import { _decorator, Animation, Camera, Component, director, Input, input, Node, UITransform, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('joystickController')
export class joystickController extends Component {
    @property(Node)
    role: Node = null;

    @property(Node)
    joystick_bg: Node = null;

    offset: number = 5;

    offsetFast: number = 8;

    @property(Node)
    canvasSize: Node = null;

    @property(Camera)
    camera: Camera = null;

    @property(Node)
    hero0: Node = null;

    isPlay: boolean = true;

    isPause: boolean = true;

    roleScaleX: number = 1;

    roleScaleY: number = 1;

    roleWalkAni: Animation = null;

    joystick_bg_width: number = 0;

    joystickCenter: Vec2 = new Vec2(0, -750);

    onLoad() {

        this.joystick_bg_width = this.joystick_bg.getComponent(UITransform).width

        input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)

        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this)

    }

    start() {
        this.role = director.getScene().getChildByPath('Canvas/hero1')

        this.roleWalkAni = this.role.getComponent(Animation)

        director.on('stopAnimation', () => {

            let hero_animation = this.role.getComponent(Animation)

            hero_animation.pause()
            hero_animation.play('hero1_stand')

        }, this)

        director.on('startAnimation', () => {

            let hero_animation = this.role.getComponent(Animation)

            hero_animation.pause()
            hero_animation.play('hero1_move')

        }, this)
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

    }

    onTouchEnd() {

        this.node.setPosition(this.joystickCenter.x, this.joystickCenter.y)

    }

    update(dt) {

        if (this.role) {

            let curPos = this.node.position
            let curRolePos = this.role.position

            if (curPos.x === this.joystickCenter.x && curPos.y === this.joystickCenter.y) {
                if (this.isPause) {
                    director.emit('stopAnimation')

                    this.isPlay = true;
                    this.isPause = false;
                }
            } else {
                if (this.isPlay) {
                    director.emit('startAnimation')

                    this.isPlay = false;
                    this.isPause = true;
                }
            }

            if (curRolePos) {

                if (curPos.x < this.joystickCenter.x + 10 && curPos.x > this.joystickCenter.x - 10 && curPos.y > this.joystickCenter.y) {
                    this.role.setPosition(curRolePos.x, curRolePos.y + this.offsetFast)
                    this.hero0.setPosition(curRolePos.x, curRolePos.y + this.offsetFast)

                } else if (curPos.x < this.joystickCenter.x + 10 && curPos.x > this.joystickCenter.x - 10 && curPos.y < this.joystickCenter.y) {

                    this.role.setPosition(curRolePos.x, curRolePos.y - this.offsetFast)
                    this.hero0.setPosition(curRolePos.x, curRolePos.y - this.offsetFast)

                } else if (curPos.x < this.joystickCenter.x && curPos.y < this.joystickCenter.y + 30 && curPos.y > this.joystickCenter.y - 30) {

                    this.role.setPosition(curRolePos.x - this.offsetFast, curRolePos.y)
                    this.hero0.setPosition(curRolePos.x - this.offsetFast, curRolePos.y)
                    this.role.setScale(-this.roleScaleX, this.roleScaleY)

                } else if (curPos.x > this.joystickCenter.x && curPos.y < this.joystickCenter.y + 30 && curPos.y > this.joystickCenter.y - 30) {

                    this.role.setPosition(curRolePos.x + this.offsetFast, curRolePos.y)
                    this.hero0.setPosition(curRolePos.x + this.offsetFast, curRolePos.y)
                    this.role.setScale(this.roleScaleX, this.roleScaleY)

                } else if (curPos.x > this.joystickCenter.x && curPos.y > this.joystickCenter.y) {

                    this.role.setPosition(curRolePos.x + this.offset, curRolePos.y + this.offset)
                    this.hero0.setPosition(curRolePos.x + this.offset, curRolePos.y + this.offset)

                    this.role.setScale(this.roleScaleX, this.roleScaleY)

                } else if (curPos.x < this.joystickCenter.x && curPos.y < this.joystickCenter.y) {

                    this.role.setPosition(curRolePos.x - this.offset, curRolePos.y - this.offset)
                    this.hero0.setPosition(curRolePos.x - this.offset, curRolePos.y - this.offset)
                    this.role.setScale(-this.roleScaleX, this.roleScaleY)

                } else if (curPos.x < this.joystickCenter.x && curPos.y > this.joystickCenter.y) {

                    this.role.setPosition(curRolePos.x - this.offset, curRolePos.y + this.offset)
                    this.hero0.setPosition(curRolePos.x - this.offset, curRolePos.y + this.offset)

                    this.role.setScale(-this.roleScaleX, this.roleScaleY)

                } else if (curPos.x > this.joystickCenter.x && curPos.y < this.joystickCenter.y) {

                    this.role.setPosition(curRolePos.x + this.offset, curRolePos.y - this.offset)
                    this.hero0.setPosition(curRolePos.x + this.offset, curRolePos.y - this.offset)

                    this.role.setScale(this.roleScaleX, this.roleScaleY)
                }
            }
        }
    }
}

