import { _decorator, Collider2D, Component, Contact2DType, director, Input, input, IPhysics2DContact, Label, Node, sys, Tween, tween, UITransform, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {

    @property(Node)
    canvas: Node = null;

    // 圆周运动的半径
    radius: number = 70;

    // 圆心
    center: Vec3 = new Vec3(0, 0, 0);

    // 完成一圈的时间
    duration: number = 4;

    // 是否顺时针做圆周运动
    isClockwise: boolean = true;

    getCoinTarget: number = 0;
    curGetCoinNum: number = 0;

    collider: Collider2D = null;

    onLoad() {
        let curRole = parseInt(sys.localStorage.getItem('game058-curRole'))

        director.getScene().getChildByPath('Canvas/role1').active = false
        director.getScene().getChildByPath(`Canvas/role${curRole}`).active = true
    }

    start() {

        let curLevel = parseInt(sys.localStorage.getItem('game058-curLevel'))

        if (curLevel === 1) {

            this.getCoinTarget = 2
            this.center = new Vec3(0, 0, 0);

        } else if (curLevel === 2) {

            this.getCoinTarget = 4
            this.center = new Vec3(0, -300, 0);

        } else if (curLevel === 3) {

            this.getCoinTarget = 4
            this.center = new Vec3(0, -200, 0);

        } else if (curLevel === 4) {

            this.getCoinTarget = 4
            this.center = new Vec3(0, 0, 0);

        } else if (curLevel === 5) {

            this.getCoinTarget = 100
            this.center = new Vec3(0, -330, 0);

        }

        this.circleMotion();

        input.on(Input.EventType.TOUCH_START, this.toggleDirection, this);

        this.collider = this.node.getComponent(Collider2D)
        this.collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)

        director.on('revive', () => {
            director.getScene().getChildByPath('Canvas/fail').active = false
            input.on(Input.EventType.TOUCH_START, this.toggleDirection, this)
            this.scheduleOnce(() => {
                this.collider.enabled = true
            }, 3)
        }, this)

        director.on('addCoin', () => {
            this.curGetCoinNum++
            if (this.curGetCoinNum === this.getCoinTarget) {
                this.gameOver('success')
            }
        }, this)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 11) {
            this.gameOver('fail')
        }
    }

    // 圆周运动方法
    circleMotion(startAngle: number = 0) {
        let angle = startAngle;

        tween(this.node)
            .repeatForever(
                tween()
                    .call(() => {
                        let radian = angle * Math.PI / 180;

                        let x = this.center.x + this.radius * Math.cos(radian);
                        let y = this.center.y + this.radius * Math.sin(radian);

                        this.node.setPosition(new Vec3(x, y, 0));

                        // 计算节点与圆心的方向向量
                        let direction = new Vec3(this.center.x - x, this.center.y - y, 0);

                        // 计算节点的旋转角度，使其始终面向圆心
                        let angleToCenter = Math.atan2(direction.y, direction.x) * 180 / Math.PI;

                        // 设置节点的旋转，使其朝向圆心
                        this.node.setRotationFromEuler(0, 0, angleToCenter + 90); // +90 使节点保持朝上

                        // 根据当前方向决定角度变化
                        if (this.isClockwise) {
                            angle -= 360 / (this.duration * 60);
                        } else {
                            angle += 360 / (this.duration * 60);
                        }

                        if (angle >= 360 || angle <= -360) {
                            angle = 0;
                        }
                    })
                    .delay(1 / 60)
            )
            .start();
    }

    // 切换运动方向
    toggleDirection() {
        // 重新计算新圆心
        let curCenterWorldPos = this.node.getChildByName('center').getWorldPosition();
        this.center = this.canvas.getComponent(UITransform).convertToNodeSpaceAR(curCenterWorldPos);

        // 计算当前节点相对于新圆心的角度
        let nodePos = this.node.getPosition();
        let deltaX = nodePos.x - this.center.x;
        let deltaY = nodePos.y - this.center.y;
        let currentAngle = Math.atan2(deltaY, deltaX) * 180 / Math.PI;

        // 切换方向
        this.isClockwise = !this.isClockwise;
        this.node.setScale(-this.node.scale.x, this.node.scale.y);

        // 从当前角度开始新的圆周运动
        this.circleMotion(currentAngle);
    }

    gameOver(result: string) {
        // 关闭物理碰撞
        if (this.collider) {
            this.collider.enabled = false
        }
        // 取消监听点击事件
        input.off(Input.EventType.TOUCH_START, this.toggleDirection, this);

        let popup = director.getScene().getChildByPath(`Canvas/${result}`)

        popup.getChildByName('coinNumLabel').getComponent(Label).string = `${this.curGetCoinNum}`
        popup.active = true

        let coinNum = parseInt(sys.localStorage.getItem('game058-coinNum'))
        sys.localStorage.setItem('game058-coinNum', coinNum + this.curGetCoinNum)

        // 如果通关成功，解锁下一关
        if (result === 'success') {
            let curLevel = parseInt(sys.localStorage.getItem('game058-curLevel'))

            let unlockLevel = sys.localStorage.getItem("game058-unlockLevel")
            if (!unlockLevel.includes(curLevel + 1)) {
                let unlockLevelsArr = JSON.parse(unlockLevel)
                unlockLevelsArr.push(curLevel + 1)
                sys.localStorage.setItem('game058-unlockLevel', JSON.stringify(unlockLevelsArr))
            }
        }
    }
}

