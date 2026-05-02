import { _decorator, Button, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Label, Node, NodeEventType, ProgressBar, RigidBody2D, sys, Tween, v2, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {

    role1: Node = null;

    role2: Node = null;

    scale: number = 0;

    moveSpeed: number = 3

    physicalPoint: number = 100

    rolePass: boolean = false;

    allowMove: boolean = true

    rigidBody: RigidBody2D = null;

    physicalProgressBar: ProgressBar = null;

    role1TargetPos: Vec3 = null;
    role2TargetPos: Vec3 = null;

    leftMoveButton: Node = null;
    rightMoveButton: Node = null;

    allowMoveRight: boolean = false

    allowMoveLeft: boolean = false

    animation: Animation = null;

    isLeftButtonPressed: boolean = false;
    isRightButtonPressed: boolean = false;

    onLoad() {
        let curLevel = parseInt(sys.localStorage.getItem('game049-curLevel'))

        if (curLevel === 1) {
            this.role1TargetPos = new Vec3(0, 80, 0)
            this.role2TargetPos = new Vec3(0, 80, 0)
        } else if (curLevel === 2) {
            this.role1TargetPos = new Vec3(204, 350, 0)
            this.role2TargetPos = new Vec3(204, 46, 0)
        } else if (curLevel === 3) {
            this.role1TargetPos = new Vec3(-118, 320, 0)
            this.role2TargetPos = new Vec3(-236, 10, 0)
        } else if (curLevel === 4) {
            this.role1TargetPos = new Vec3(200, 380, 0)
            this.role2TargetPos = new Vec3(240, -66, 0)
        }
    }

    start() {
        this.scale = this.node.scale.y

        this.rigidBody = this.node.getComponent(RigidBody2D)

        let collider = this.node.getComponent(Collider2D)
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)

        this.physicalProgressBar = director.getScene().getChildByPath('Canvas/physicalBar').getComponent(ProgressBar)

        this.role1 = director.getScene().getChildByPath('Canvas/role1')
        this.role2 = director.getScene().getChildByPath('Canvas/role2')

        director.on("roleMove", this.roleMove, this)

        director.on("restorePhysical", (level: number) => {
            this.physicalPoint += level === 0 ? 20 : 100 - this.physicalPoint
            this.physicalProgressBar.progress = this.physicalPoint / 100
        }, this)
    }

    roleMove(direction: number) {

        if (direction === 1 && this.allowMove) {

            this.allowMove = false
            this.rigidBody.applyForce(v2(0, 1500), v2(0, 0), true)
            // 减少体力值
            this.physicalPoint -= 5
            this.physicalProgressBar.progress = this.physicalPoint / 100

        } else if ((direction === 2 || direction === 3)) {

            let force = direction === 2 ? -200 : 200
            this.rigidBody.applyForce(v2(force, 0), v2(0, 0), true)

            this.physicalPoint -= 2
            this.physicalProgressBar.progress = this.physicalPoint / 100
        } 

        if (this.physicalPoint <= 0) {
            director.emit('gameOver', 'revive')
        }
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        
        if (box_collier.tag === 1) {
            if (!this.rolePass) {

                this.rolePass = true
                director.off("roleMove", this.roleMove, this)

                let targetPos = this.node.name === 'role1' ? this.role1TargetPos : this.role2TargetPos

                let tween = new Tween(this.node)
                tween.to(2, {
                    position: targetPos,
                    scale: new Vec3(0, 0, 0),
                    angle: 360
                }, {
                    easing: 'sineInOut',
                    onComplete: () => {
                        this.node.destroy()
                        if ((this.role1.active === false && this.role2.active === false)) {
                            director.emit('gameOver', 'success')
                        }
                    }
                }).start();
            }
        } else if (box_collier.tag === 2) {
            this.allowMove = true
        } else if (box_collier.tag === 3) {
            director.emit('gameOver', 'revive')
        }
    }

    update(dt: number) {
    }
}

