import { _decorator, Animation, Component, director, find, Input, input, instantiate, Label, Node, Prefab, sys, UITransform, Vec2, Vec3 } from 'cc';
let { ccclass, property } = _decorator;

@ccclass('joystickController')
export class joystickController extends Component {

    angleDeg: number = 0;

    uiTransform: UITransform = null

    joystickCenter: Vec2 = new Vec2(150, 50);

    roleAni: Animation = null;

    canvasSize: Node = null;

    arrow: Node = null;

    role: Node = null;

    attackCount: number = 10

    curAttackCount: number = 0

    @property(Prefab)
    attack: Prefab = null;

    @property(Label)
    remainAttackNumLabel: Label = null;

    onLoad() {
        let curLevel = parseInt(sys.localStorage.getItem('game052-curLevel'))
        for (let i = 1; i < 6; i++) {
            if (i === curLevel) {
                this.attackCount = Math.floor(5 * i * 1.5)
                if (i === 5) {
                    this.attackCount = 20
                }
                this.curAttackCount = this.attackCount
            }
        }
    }

    start() {

        this.role = director.getScene().getChildByPath('Canvas/role')
        this.roleAni = this.role.getComponent(Animation)

        this.arrow = this.role.getChildByName('arrow')

        this.canvasSize = director.getScene().getChildByPath('Canvas/canvasSize')

        this.uiTransform = this.canvasSize.getComponent(UITransform)

        this.remainAttackNumLabel.string = `${this.attackCount}`

        input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)
        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this)

        director.on('roleRevive', () => {
            this.curAttackCount = this.attackCount
        }, this)

        director.on('gameOver', () => {
            input.off(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)
            input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this)
        }, this)

    }

    onTouchMove(event) {
        let touchPos = event.getUILocation();

        let uiNodePos = this.uiTransform.convertToNodeSpaceAR(new Vec3(touchPos.x, touchPos.y, 0));

        this.node.setPosition(uiNodePos.x, uiNodePos.y)

        this.arrow.active = true
    }

    onTouchEnd() {
        if (this.curAttackCount > 0) {
            this.createAttackPrefab()

            this.node.setPosition(0, 650)
            this.arrow.active = false
    
            this.roleAni.play('roleAttack')
    
            this.roleAni.once(Animation.EventType.FINISHED, () => {
                this.roleAni.play('roleMove');
            }, this);
    
            this.curAttackCount--
            this.remainAttackNumLabel.string = `${this.curAttackCount}`
    
            if (this.curAttackCount === 0) {
                director.emit('roleDie')
            }
        }
    }

    createAttackPrefab() {

        let targetAngleDeg = this.angleDeg

        this.scheduleOnce(() => {
            let rolePos = this.role.position

            let attack = instantiate(this.attack);
            attack.setParent(find('Canvas'));
            attack.setRotationFromEuler(0, 0, targetAngleDeg)
            attack.setPosition(rolePos.x + 135, rolePos.y + 50)
        }, 0.5)

        return
    }

    calcRotation() {
        let mainJoystickPos = this.node.getPosition();

        let deltaX: number = mainJoystickPos.x - this.joystickCenter.x;
        let deltaY: number = mainJoystickPos.y - this.joystickCenter.y;

        let angleRad: number = Math.atan2(deltaY, deltaX);

        let angleDeg: number = angleRad * 180 / Math.PI;

        if (angleDeg < 0) {
            angleDeg += 360;
        }

        if (angleDeg <= 180 && angleDeg > 90) {
            angleDeg += 180
        } else if (angleDeg < 270 && angleDeg > 180) {
            angleDeg -= 180
        } else if (angleDeg > 0 && angleDeg < 90) {
            angleDeg += 180
        } else if (angleDeg < 360 && angleDeg > 270) {
            angleDeg -= 180
        }

        return angleDeg
    }

    
    gameOver() {
        input.off(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)
        input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this)


    }

    update(deltaTime: number) {
        if (this.arrow) {
            this.angleDeg = this.calcRotation()
            this.arrow.setRotationFromEuler(0, 0, this.angleDeg)
        }
    }
}



