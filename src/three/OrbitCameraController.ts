import * as THREE from 'three';
import gsap from 'gsap';

export class OrbitCameraController {
  private camera: THREE.PerspectiveCamera;
  private domElement: HTMLElement;
  private isDragging = false;
  private lastMouse = new THREE.Vector2();
  private keys: Record<string, boolean> = {};

  // Spherical coordinates
  private theta = 0;      // horizontal angle
  private phi = Math.PI / 3; // vertical angle (from top)
  private radius = 8;
  private target = new THREE.Vector3(0, 1.2, 0); // center of body

  private minRadius = 2;
  private maxRadius = 14;
  private minPhi = 0.2;
  private maxPhi = Math.PI - 0.2;

  private isAnimating = false;
  _pendingClick: THREE.Vector2 | null = null;
  _pendingHover: THREE.Vector2 | null = null;

  constructor(camera: THREE.PerspectiveCamera, domElement: HTMLElement) {
    this.camera = camera;
    this.domElement = domElement;
    this.bindEvents();
    this.updateCamera();
  }

  private bindEvents() {
    const el = this.domElement;
    el.addEventListener('mousedown', this.onMouseDown);
    el.addEventListener('mousemove', this.onMouseMove);
    el.addEventListener('mouseup', this.onMouseUp);
    el.addEventListener('wheel', this.onWheel, { passive: false });
    el.addEventListener('click', this.onClick);
    window.addEventListener('keydown', (e) => { this.keys[e.code] = true; });
    window.addEventListener('keyup', (e) => { this.keys[e.code] = false; });
  }

  private onMouseDown = (e: MouseEvent) => {
    this.isDragging = true;
    this.lastMouse.set(e.clientX, e.clientY);
  };

  private onMouseMove = (e: MouseEvent) => {
    // Update hover position for raycasting
    const rect = this.domElement.getBoundingClientRect();
    this._pendingHover = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );

    if (!this.isDragging || this.isAnimating) return;
    const dx = e.clientX - this.lastMouse.x;
    const dy = e.clientY - this.lastMouse.y;
    this.lastMouse.set(e.clientX, e.clientY);

    this.theta -= dx * 0.005;
    this.phi = THREE.MathUtils.clamp(
      this.phi + dy * 0.005,
      this.minPhi,
      this.maxPhi
    );
    this.updateCamera();
  };

  private onMouseUp = () => { this.isDragging = false; };

  private onWheel = (e: WheelEvent) => {
    e.preventDefault();
    if (this.isAnimating) return;
    this.radius = THREE.MathUtils.clamp(
      this.radius + e.deltaY * 0.01,
      this.minRadius,
      this.maxRadius
    );
    this.updateCamera();
  };

  private onClick = (e: MouseEvent) => {
    const rect = this.domElement.getBoundingClientRect();
    this._pendingClick = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
  };

  consumePendingClick(): THREE.Vector2 | null {
    const c = this._pendingClick;
    this._pendingClick = null;
    return c;
  }

  consumePendingHover(): THREE.Vector2 | null {
    const h = this._pendingHover;
    this._pendingHover = null;
    return h;
  }

  update() {
    if (this.isAnimating) return;

    const speed = 0.02;
    if (this.keys['ArrowLeft'] || this.keys['KeyA']) this.theta += speed;
    if (this.keys['ArrowRight'] || this.keys['KeyD']) this.theta -= speed;
    if (this.keys['ArrowUp'] || this.keys['KeyW']) {
      this.phi = THREE.MathUtils.clamp(this.phi - speed, this.minPhi, this.maxPhi);
    }
    if (this.keys['ArrowDown'] || this.keys['KeyS']) {
      this.phi = THREE.MathUtils.clamp(this.phi + speed, this.minPhi, this.maxPhi);
    }
    if (this.keys['Equal'] || this.keys['NumpadAdd']) {
      this.radius = Math.max(this.minRadius, this.radius - 0.05);
    }
    if (this.keys['Minus'] || this.keys['NumpadSubtract']) {
      this.radius = Math.min(this.maxRadius, this.radius + 0.05);
    }

    if (Object.values(this.keys).some(Boolean)) {
      this.updateCamera();
    }
  }

  private updateCamera() {
    const x = this.radius * Math.sin(this.phi) * Math.sin(this.theta);
    const y = this.radius * Math.cos(this.phi);
    const z = this.radius * Math.sin(this.phi) * Math.cos(this.theta);

    this.camera.position.set(
      this.target.x + x,
      this.target.y + y,
      this.target.z + z
    );
    this.camera.lookAt(this.target);
  }

  focusOrgan(position: THREE.Vector3, onComplete?: () => void) {
    this.isAnimating = true;
    const newTarget = position.clone();
    const newRadius = 2.5;

    // Calculate new theta/phi to keep current viewing angle
    const dir = this.camera.position.clone().sub(this.target).normalize();
    const newPos = newTarget.clone().add(dir.multiplyScalar(newRadius));

    gsap.to(this.camera.position, {
      x: newPos.x,
      y: newPos.y,
      z: newPos.z,
      duration: 1.0,
      ease: 'power2.inOut',
      onUpdate: () => {
        this.camera.lookAt(
          THREE.MathUtils.lerp(this.target.x, newTarget.x, 0.05),
          THREE.MathUtils.lerp(this.target.y, newTarget.y, 0.05),
          THREE.MathUtils.lerp(this.target.z, newTarget.z, 0.05)
        );
      },
      onComplete: () => {
        this.target.copy(newTarget);
        this.radius = newRadius;
        // Recalculate spherical from current camera position
        const offset = this.camera.position.clone().sub(this.target);
        this.radius = offset.length();
        this.phi = Math.acos(THREE.MathUtils.clamp(offset.y / this.radius, -1, 1));
        this.theta = Math.atan2(offset.x, offset.z);
        this.isAnimating = false;
        onComplete?.();
      },
    });
  }

  resetToBody(onComplete?: () => void) {
    this.isAnimating = true;
    const bodyCenter = new THREE.Vector3(0, 1.2, 0);
    const newRadius = 8;

    const dir = this.camera.position.clone().sub(this.target).normalize();
    const newPos = bodyCenter.clone().add(dir.multiplyScalar(newRadius));

    gsap.to(this.camera.position, {
      x: newPos.x,
      y: newPos.y,
      z: newPos.z,
      duration: 1.0,
      ease: 'power2.inOut',
      onUpdate: () => {
        const t = 0.05;
        this.target.lerp(bodyCenter, t);
        this.camera.lookAt(this.target);
      },
      onComplete: () => {
        this.target.copy(bodyCenter);
        this.radius = newRadius;
        const offset = this.camera.position.clone().sub(this.target);
        this.radius = offset.length();
        this.phi = Math.acos(THREE.MathUtils.clamp(offset.y / this.radius, -1, 1));
        this.theta = Math.atan2(offset.x, offset.z);
        this.isAnimating = false;
        onComplete?.();
      },
    });
  }

  destroy() {
    const el = this.domElement;
    el.removeEventListener('mousedown', this.onMouseDown);
    el.removeEventListener('mousemove', this.onMouseMove);
    el.removeEventListener('mouseup', this.onMouseUp);
    el.removeEventListener('wheel', this.onWheel);
    el.removeEventListener('click', this.onClick);
  }
}
