import { _decorator, Animation, AnimationClip, Component, director, find, Input, input, instantiate, Node, Prefab, RigidBody2D, UITransform, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('joystickController')
export class joystickController extends Component {

    @property(Prefab)
    gun: Prefab = null;

    @property(Node)
    arrow: Node = null;

    @property(Node)
    joystick_bg: Node = null;

    @property(Node)
    canvasSize: Node = null;

    @property(Node)
    hero: Node = null;

    shootSpeed: number = 500;

    isPlayAni: boolean = true;

    isRotationChange: Boolean = true;

    joystick_bg_width: number = 0;

    joystickCenter: Vec2 = new Vec2(0, -340);

    onLoad() {

        this.joystick_bg_width = this.joystick_bg.getComponent(UITransform).width

        input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)

        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this)

    }

    onTouchMove(event) {

        if (this.isPlayAni) {
            let animation = this.hero.getComponent(Animation)
            animation.play('heroAttack')
            this.isPlayAni = false;
            this.createGunPrefab();
        }

        let touchPos = event.getUILocation();

        let uiNodePos1 = this.canvasSize.getComponent(UITransform).convertToNodeSpaceAR(new Vec3(touchPos.x, touchPos.y, 0));

        let mainJoystickX = uiNodePos1.x
        let mainJoystickY = uiNodePos1.y

        let mainJoystickPos = new Vec2(mainJoystickX, mainJoystickY)

        let distance = Vec2.distance(mainJoystickPos, this.joystickCenter)

        if (distance <= this.joystick_bg_width / 2) {

            this.node.setPosition(uiNodePos1.x, uiNodePos1.y)

        } else {
            let angle = Math.atan2(mainJoystickY - this.joystickCenter.y, mainJoystickX - this.joystickCenter.x);

            let offsetX = Math.cos(angle) * this.joystick_bg_width / 2;

            let offsetY = Math.sin(angle) * this.joystick_bg_width / 2;

            this.node.setPosition(this.joystickCenter.x + offsetX, this.joystickCenter.y + offsetY);

        }
    }

    onTouchEnd() {

        this.isPlayAni = true;

        this.hero.getComponent(Animation).play('heroAttackEnd')

        // 手柄回到原位, 但是弓箭的角度不变
        // this.isRotationChange = false;

        this.node.setPosition(this.joystickCenter.x, this.joystickCenter.y)

        let angleInDegrees: number = this.gun['prefab'].eulerAngles.z;

        let angleInRadians: number = angleInDegrees * Math.PI / 180;

        let velocityX: number = Math.cos(angleInRadians);
        let velocityY: number = Math.sin(angleInRadians);

        let velocity: Vec2 = new Vec2(velocityX, velocityY).multiplyScalar(this.shootSpeed);

        this.gun['prefab'].getComponent(RigidBody2D).linearVelocity = velocity;

    }

    createGunPrefab() {
        let gun = instantiate(this.gun);

        gun.setParent(find('Canvas'));

        gun.setSiblingIndex(4);

        gun.setPosition(-204, -6)

        this.gun['prefab'] = gun
    }

    calcRotation() {
        let joystickBgPos = new Vec2(0, -340)
        let mainJoystickPos = this.node.getPosition();

        let deltaX: number = mainJoystickPos.x - joystickBgPos.x;
        let deltaY: number = mainJoystickPos.y - joystickBgPos.y;

        let angleRad: number = Math.atan2(deltaY, deltaX);

        let angleDeg: number = angleRad * 180 / Math.PI;

        if (angleDeg < 0) {
            angleDeg += 360;
        }

        return angleDeg
    }

    update(dt) {
        // if (this.gun['prefab'] && this.arrow) {
            // console.log('this.gun["prefab"]', this.gun['prefab'])
            let angleDeg = this.calcRotation()
            this.arrow.setRotationFromEuler(0, 0, angleDeg - 50)
            director.emit('changeBulletAngleDeg', angleDeg)
            // this.gun['prefab'].setRotationFromEuler(0, 0, angleDeg)
        // }
    }
}

