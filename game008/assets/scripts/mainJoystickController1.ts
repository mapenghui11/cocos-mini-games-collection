import { _decorator, Animation, Camera, Component, director, input, Input, Node, Prefab, UITransform, Vec2, Vec3, view, View } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('mainJoystickController1')
export class mainJoystickController1 extends Component {
    @property(Node)
    bg: Node = null;

    @property(Node)
    joystick_bg: Node = null;

    @property(Node)
    walls: Node = null;

    @property({ type: Prefab })
    diamondPrefab: Prefab | null = null;

    @property(Node)
    canvasSize: Node = null;

    isPlay: boolean = true;

    isPause: boolean = true;

    isMoveMapAndWall = true;

    roleScaleX: number = -0.2;

    roleScaleY: number = 0.2;

    roleWalkAni: Animation = null;

    joystick_bg_width: number = 0;

    joystickCenter: Vec2 = new Vec2(-380, -145);

    role: Node = null;

    onLoad() {

        this.joystick_bg_width = this.joystick_bg.getComponent(UITransform).width

        input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)

        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this)

    }

    start() {
        // this.role = director.getScene().getChildByPath('Canvas/allHero/hero2')

        this.roleWalkAni = this.role.getComponent(Animation)

        director.on('stopAnimation', () => {

            this.role.getComponent(Animation).pause()

        }, this)

        director.on('startAnimation', () => {

            this.role.getComponent(Animation).play()

        }, this)

    }

    onTouchMove(event) {

        let touchPos = event.getUILocation();

        let uiNodePos = this.canvasSize.getComponent(UITransform).convertToNodeSpaceAR(new Vec3(touchPos.x, touchPos.y, 0));

        let mainJoystickX = uiNodePos.x
        let mainJoystickY = uiNodePos.y

        let mainJoystickPos = new Vec2(mainJoystickX, mainJoystickY)

        let distance = Vec2.distance(mainJoystickPos, this.joystickCenter)

        if (distance <= this.joystick_bg_width / 2) {

            this.node.setPosition(mainJoystickX, mainJoystickY)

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
            let curBgPos = this.bg.position
            let curRolePos = this.role.position
            let curWallsPos = this.walls.position

            // if (curPos.x === this.joystickCenter.x && curPos.y === this.joystickCenter.y) {

            //     if (this.isPause) {

            //         director.emit('stopAnimation')

            //         this.isPlay = true;

            //         this.isPause = false;
            //     }

            // } else {

            //     if (this.isPlay) {

            //         director.emit('startAnimation')

            //         this.isPlay = false;

            //         this.isPause = true;

            //     }
            // }
            if (curRolePos) {
                // 如果角色和墙壁的距离大于1350, 那么背景停止移动
                if ((curRolePos.x - curWallsPos.x) < -1340 && (curRolePos.y - curWallsPos.y) > 2580) {

                    console.log('左上角')
                    if (curPos.y < this.joystickCenter.y) {
                        this.bg.setPosition(curBgPos.x, curBgPos.y + 3)
                        this.walls.setPosition(curWallsPos.x, curWallsPos.y + 3)
                        director.emit('diamondDown')
                    } else if (curPos.x > this.joystickCenter.x) {
                        this.bg.setPosition(curBgPos.x - 3, curBgPos.y)
                        this.walls.setPosition(curWallsPos.x - 3, curWallsPos.y)
                        director.emit('diamondUp')
                    }

                } else if ((curRolePos.x - curWallsPos.x) < -1340 && (curRolePos.y - curWallsPos.y) < 100) {

                    console.log('左下角')
                    if (curPos.y > this.joystickCenter.y) {
                        this.bg.setPosition(curBgPos.x, curBgPos.y - 3)
                        this.walls.setPosition(curWallsPos.x, curWallsPos.y - 3)
                        director.emit('diamondDown')
                    } else if (curPos.x > this.joystickCenter.x) {
                        this.bg.setPosition(curBgPos.x - 3, curBgPos.y)
                        this.walls.setPosition(curWallsPos.x - 3, curWallsPos.y)
                        director.emit('diamondUp')
                    }
                } else if ((curRolePos.x - curWallsPos.x) > 1340 && (curRolePos.y - curWallsPos.y) < 100) {

                    console.log('右下角')
                    if (curPos.y > this.joystickCenter.y) {
                        this.bg.setPosition(curBgPos.x, curBgPos.y - 3)
                        this.walls.setPosition(curWallsPos.x, curWallsPos.y - 3)
                        director.emit('diamondDown')
                    } else if (curPos.x < this.joystickCenter.x) {
                        this.bg.setPosition(curBgPos.x + 3, curBgPos.y)
                        this.walls.setPosition(curWallsPos.x + 3, curWallsPos.y)
                        director.emit('diamondUp')
                    }
                } else if ((curRolePos.x - curWallsPos.x) > 1340 && (curRolePos.y - curWallsPos.y) > 2580) {

                    console.log('左上角')
                    if (curPos.y < this.joystickCenter.y) {
                        this.bg.setPosition(curBgPos.x, curBgPos.y + 3)
                        this.walls.setPosition(curWallsPos.x, curWallsPos.y + 3)
                        director.emit('diamondDown')
                    } else if (curPos.x < this.joystickCenter.x) {
                        this.bg.setPosition(curBgPos.x + 3, curBgPos.y)
                        this.walls.setPosition(curWallsPos.x + 3, curWallsPos.y)
                        director.emit('diamondUp')
                    }
                }
                else if ((curRolePos.x - curWallsPos.x) < -1340 && curPos.x < this.joystickCenter.x) {
                    if (curPos.y < this.joystickCenter.y) {
                        this.bg.setPosition(curBgPos.x, curBgPos.y + 3)
                        this.walls.setPosition(curWallsPos.x, curWallsPos.y + 3)
                        director.emit('diamondDown')
                    } else if (curPos.y > this.joystickCenter.y) {
                        this.bg.setPosition(curBgPos.x, curBgPos.y - 3)
                        this.walls.setPosition(curWallsPos.x, curWallsPos.y - 3)
                        director.emit('diamondUp')
                    }
                } else if ((curRolePos.x - curWallsPos.x) > 1340 && curPos.x > this.joystickCenter.x) {
                    if (curPos.y < this.joystickCenter.y) {
                        this.bg.setPosition(curBgPos.x, curBgPos.y + 3)
                        this.walls.setPosition(curWallsPos.x, curWallsPos.y + 3)
                        director.emit('diamondDown')
                    } else if (curPos.y > this.joystickCenter.y) {
                        this.bg.setPosition(curBgPos.x, curBgPos.y - 3)
                        this.walls.setPosition(curWallsPos.x, curWallsPos.y - 3)
                        director.emit('diamondUp')
                    }
                } else if ((curRolePos.y - curWallsPos.y) < 100 && curPos.y < this.joystickCenter.y) {
                    if (curPos.x < this.joystickCenter.x) {
                        this.bg.setPosition(curBgPos.x + 3, curBgPos.y)
                        this.walls.setPosition(curWallsPos.x + 3, curWallsPos.y)
                        this.role.setScale(this.roleScaleX, this.roleScaleY)
                        director.emit('diamondLeft')
                    } else if (curPos.y > this.joystickCenter.x) {
                        this.bg.setPosition(curBgPos.x - 3, curBgPos.y)
                        this.walls.setPosition(curWallsPos.x - 3, curWallsPos.y)
                        this.role.setScale(-this.roleScaleX, this.roleScaleY)
                        director.emit('diamondRight')
                    }

                } else if ((curRolePos.y - curWallsPos.y) > 2580 && curPos.y > this.joystickCenter.y) {
                    if (curPos.x < this.joystickCenter.x) {
                        this.bg.setPosition(curBgPos.x + 3, curBgPos.y)
                        this.walls.setPosition(curWallsPos.x + 3, curWallsPos.y)
                        this.role.setScale(this.roleScaleX, this.roleScaleY)
                        director.emit('diamondLeft')
                    } else if (curPos.y > this.joystickCenter.x) {
                        this.bg.setPosition(curBgPos.x - 3, curBgPos.y)
                        this.walls.setPosition(curWallsPos.x - 3, curWallsPos.y)
                        this.role.setScale(-this.roleScaleX, this.roleScaleY)
                        director.emit('diamondRight')
                    }
                } else if (curPos.x < this.joystickCenter.x + 10 && curPos.x > this.joystickCenter.x - 10 && curPos.y > this.joystickCenter.y) {

                    this.bg.setPosition(curBgPos.x, curBgPos.y - 3)
                    this.walls.setPosition(curWallsPos.x, curWallsPos.y - 3)

                    if (this.role.position.y <= 80) {
                        this.role.setPosition(this.role.position.x, this.role.position.y + 3)
                    }

                    director.emit('diamondUp')

                } else if (curPos.x < this.joystickCenter.x + 10 && curPos.x > this.joystickCenter.x - 10 && curPos.y < this.joystickCenter.y) {

                    this.bg.setPosition(curBgPos.x, curBgPos.y + 3)
                    this.walls.setPosition(curWallsPos.x, curWallsPos.y + 3)

                    if (this.role.position.y >= -80) {
                        this.role.setPosition(this.role.position.x, this.role.position.y - 3)
                    }

                    director.emit('diamondDown')

                } else if (curPos.x < this.joystickCenter.x && curPos.y < this.joystickCenter.y + 30 && curPos.y > this.joystickCenter.y - 30) {

                    this.role.setScale(this.roleScaleX, this.roleScaleY)

                    this.bg.setPosition(curBgPos.x + 3, curBgPos.y)
                    this.walls.setPosition(curWallsPos.x + 3, curWallsPos.y)

                    if (this.role.position.x >= -80) {
                        this.role.setPosition(this.role.position.x - 3, this.role.position.y)
                    }

                    director.emit('diamondLeft')

                } else if (curPos.x > this.joystickCenter.x && curPos.y < this.joystickCenter.y + 30 && curPos.y > this.joystickCenter.y - 30) {

                    this.role.setScale(-this.roleScaleX, this.roleScaleY)

                    this.bg.setPosition(curBgPos.x - 3, curBgPos.y)
                    this.walls.setPosition(curWallsPos.x - 3, curWallsPos.y)

                    if (this.role.position.x <= 80) {
                        this.role.setPosition(this.role.position.x + 3, this.role.position.y)
                    }

                    director.emit('diamondRight')


                } else if (curPos.x > this.joystickCenter.x && curPos.y > this.joystickCenter.y) {

                    this.role.setScale(-this.roleScaleX, this.roleScaleY)

                    this.bg.setPosition(curBgPos.x - 3, curBgPos.y - 3)
                    this.walls.setPosition(curWallsPos.x - 3, curWallsPos.y - 3)

                    if (this.role.position.x <= 80 && this.role.position.y <= 80) {
                        this.role.setPosition(this.role.position.x + 3, this.role.position.y + 3)
                    }

                    director.emit('diamondRight_Up')

                } else if (curPos.x < this.joystickCenter.x && curPos.y < this.joystickCenter.y) {

                    this.role.setScale(this.roleScaleX, this.roleScaleY)

                    this.bg.setPosition(curBgPos.x + 3, curBgPos.y + 3)
                    this.walls.setPosition(curWallsPos.x + 3, curWallsPos.y + 3)

                    if (this.role.position.x >= -80 && this.role.position.y >= -80) {
                        this.role.setPosition(this.role.position.x - 3, this.role.position.y - 3)
                    }

                    director.emit('diamondRight_Down')

                } else if (curPos.x < this.joystickCenter.x && curPos.y > this.joystickCenter.y) {

                    this.role.setScale(this.roleScaleX, this.roleScaleY)

                    this.bg.setPosition(curBgPos.x + 3, curBgPos.y - 3)
                    this.walls.setPosition(curWallsPos.x + 3, curWallsPos.y - 3)

                    if (this.role.position.x >= -80 && this.role.position.y <= 80) {
                        this.role.setPosition(this.role.position.x - 3, this.role.position.y + 3)
                    }

                    director.emit('diamondLeft_Up')

                } else if (curPos.x > this.joystickCenter.x && curPos.y < this.joystickCenter.y) {

                    this.role.setScale(-this.roleScaleX, this.roleScaleY)

                    this.bg.setPosition(curBgPos.x - 3, curBgPos.y + 3)
                    this.walls.setPosition(curWallsPos.x - 3, curWallsPos.y + 3)

                    if (this.role.position.x <= 80 && this.role.position.y >= -80) {
                        this.role.setPosition(this.role.position.x + 3, this.role.position.y - 3)
                    }

                    director.emit('diamondLeft_Down')

                }
            }
        }
    }
}