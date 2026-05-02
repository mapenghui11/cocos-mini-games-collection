import { _decorator, Collider, Collider2D, Component, Contact2DType, director, Input, input, IPhysics2DContact, Node, UITransform, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('joystickController')
export class joystickController extends Component {

    // 绳索延长缩短的速度
    roleSpeed: number = 1;

    @property(Node)
    canvasSize: Node = null;

    @property(Node)
    joystick_bg: Node = null;

    @property(Node)
    preview: Node = null;

    @property(Node)
    rope: Node = null;

    // 碰撞位置
    worldManifold: Vec2 = null;
    // 碰撞节点
    targetPlatform: Node = null;

    // 是否移动遥感
    startControl: boolean = null;
    endControl: boolean = null;

    // 是否碰到平台
    isTouchPlatform: boolean = false;

    // 是否允许缩短
    isAllowShort: boolean = false;

    joystick_bg_width: number = 0;

    joystickCenter: Vec2 = new Vec2(0, -360);

    onLoad() {
        this.joystick_bg_width = this.joystick_bg.getComponent(UITransform).width * 0.8

        input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)

        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this)
    }

    start() {
        let ropeCollider = this.rope.getComponent(Collider2D)
        ropeCollider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)

        director.on('isGameOver', () => {
            input.off(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)
            input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this)
        })
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        this.isTouchPlatform = true

        let worldManifold = contact.getWorldManifold();
        let points = worldManifold.points;
        points.forEach(point => {
            this.worldManifold = point
        });
    }

    onTouchMove(event) {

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

        this.startControl = true
    }

    onTouchEnd() {
        this.node.setPosition(this.joystickCenter.x, this.joystickCenter.y)
        this.startControl = false
        this.endControl = true
    }

    calcRotation() {
        let joystickBgPos = new Vec2(0, -360)
        let mainJoystickPos = this.node.getPosition();

        let deltaX = mainJoystickPos.x - joystickBgPos.x;
        let deltaY = mainJoystickPos.y - joystickBgPos.y;

        let angleRad = Math.atan2(deltaY, deltaX);

        let angleDeg = angleRad * 180 / Math.PI;

        return angleDeg
    }

    update(deltaTime: number) {
        if (this.startControl === null) {
            return
        }
        if (this.startControl) {
            this.preview.active = true
            let angleDeg = this.calcRotation()
            this.preview.setRotationFromEuler(0, 0, angleDeg - 90)
            this.rope.setRotationFromEuler(0, 0, angleDeg - 90)
        } else {
            this.preview.active = false
            this.preview.setRotationFromEuler(0, 0, 0)
            if (this.rope.scale.y > 1.2) {
                this.isAllowShort = true
                this.endControl = false
            } else if (this.rope.scale.y < 0.05) {
                this.isAllowShort = false
            }

            // 没有碰到平台
            if (!this.isTouchPlatform && this.rope.scale.y < 1.2 && !this.isAllowShort && this.endControl) {
                let newScale = this.rope.scale.clone();
                newScale.y += this.roleSpeed * deltaTime;
                this.rope.scale = newScale;
            }
            else if (this.isAllowShort && this.rope.scale.y > 0.05) {
                let newScale = this.rope.scale.clone();
                newScale.y -= this.roleSpeed * deltaTime;
                this.rope.scale = newScale;
            }
            // 碰到平台
            else if (this.isTouchPlatform) {
                this.rope.setScale(1, 0.05)
                this.rope.setRotationFromEuler(0, 0, 0)
                this.preview.setRotationFromEuler(0, 0, 0)
                director.emit('roleMove', this.worldManifold)
                this.isTouchPlatform = false
                this.endControl = false
            }
        }
    }
}
