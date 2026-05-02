import { _decorator, Animation, Component, director, Node, Tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('role1Controller')
export class role1Controller extends Component {
    speed: number = 200;

    roleData: { index: number, position: Vec3 }[] = [];

    isTargetRole: boolean = false

    start() {

        director.on("getRolePosData", (roleData) => {
            this.roleData = roleData
        }, this)

        let curPos = this.node.position
        director.on('selectRole1', (position) => {

            if (curPos.x === position.x && curPos.y === position.y) {
                this.node.setPosition(curPos.x, curPos.y + 30)
                this.node.getComponent(Animation).play('roleMove')

                this.isTargetRole = true
            }
        }, this)

        director.on('role1Move', (position: Vec3, index: number) => {
            if (this.isTargetRole) {
                let tween = new Tween(this.node);
                let newPostion = new Vec3(position.x, position.y + 40, 0)
                let distance = Vec3.distance(this.node.position, position)
                tween.to(distance / this.speed, { position: newPostion }, {
                    onStart: () => {
                        let curScale = this.node.scale
                        let curPosX = this.node.position.x
                        if ((curPosX > position.x && curPos.x < 0) || (curPosX < position.x && curPos.x > 0)) {
                            this.node.setScale(-curScale.x, curScale.y)
                        }
                    },
                    onComplete: () => {
                        let curScale = this.node.scale
                        if ((position.x > 0 && curScale.x > 0) || (position.x < 0 && curScale.x < 0)) {
                            this.node.setScale(-curScale.x, curScale.y)
                        }
                        let animation = this.node.getComponent(Animation);
                        let animState = animation.getState("roleMove");
                        animState.repeatCount = 1;
                        animation.play("roleMove");

                        animation.on(Animation.EventType.FINISHED, () => {
                            animState.repeatCount = Infinity;
                            animation.stop(); 
                        });
                        this.roleData[index-1].position = newPostion
                        director.emit('returnNewRoleData', this.roleData)
                        this.isTargetRole = false
                    }
                })
                tween.start();
            }
        }, this)

        director.on('success', () => {
            // this.scheduleOnce(() => {
                let targetPos = new Vec3(400, 400)
                if (this.node.position.x > 0) {
                    targetPos = new Vec3(-400, 400)
                }
                this.node.getComponent(Animation).play('roleMove')
                let tween = new Tween(this.node);
                let distance = Vec3.distance(this.node.position, targetPos)
                tween.to(distance / 400, { position: targetPos})
                tween.start();
            // },5)
        }, this)
    }

    update(deltaTime: number) {
        
    }
}

