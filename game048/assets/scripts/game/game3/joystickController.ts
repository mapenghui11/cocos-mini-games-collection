import { _decorator, Component, director, Input, input, Label, Node, sys, UITransform, Vec2, Vec3 } from 'cc';
let { ccclass, property } = _decorator;

@ccclass('joystickController')
export class joystickController extends Component {

    speed: number = 200

    scale: number = 0;

    // 通關後獲得的金幣
    getCoinNum: number = 5

    isChangeDirection: boolean = true

    uiTransform: UITransform = null

    joystickBgWidth: number = 0;

    joystickCenter: Vec2 = new Vec2(0, -365);

    role: Node = null;

    @property(Node)
    joystickBg: Node = null;

    @property(Node)
    canvasSize: Node = null;

    onLoad() {
        sys.localStorage.setItem('game048-curLevel', 3)
    }

    start() {
        let curRole = sys.localStorage.getItem('game048-curRole')
        this.role = director.getScene().getChildByPath(`Canvas/allRole/role${curRole}`)

        this.scale = this.role.scale.x

        this.uiTransform = this.canvasSize.getComponent(UITransform)

        this.joystickBgWidth = this.joystickBg.getComponent(UITransform).width * this.joystickBg.scale.x

        input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)
        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this)

        director.on('gameOver', () => {
        
            let highestScore = parseInt(sys.localStorage.getItem('game048-highestScore'))
            let curLevel = parseInt(sys.localStorage.getItem('game048-curLevel'))

            // 顯示獲得的金幣數量
            let coinLabel = director.getScene().getChildByPath('Canvas/gameOverPopup/coinNum/coinLabel')
            coinLabel.getComponent(Label).string = curLevel > highestScore ? `${this.getCoinNum}` : '0'

            // 显示复活次数
            let reviveNumLabel = director.getScene().getChildByPath('Canvas/reviveBg/Label/reviveNum')
            let reviveNum = sys.localStorage.getItem('game048-reviveNum')
            reviveNumLabel.getComponent(Label).string = `${reviveNum}`

            // 显示存檔次数
            let cdNumLabel = director.getScene().getChildByPath('Canvas/reviveBg/cdNumLabel/cdNum')

            let archiveNum = sys.localStorage.getItem('game048-archiveNum')
            let isPermanentArchive = sys.localStorage.getItem('game048-isPermanentArchive')

            cdNumLabel.getComponent(Label).string = isPermanentArchive ? '∞' : `${archiveNum}`


            // 顯示復活彈窗
            let reviveBg = director.getScene().getChildByPath('Canvas/reviveBg')
            reviveBg.active = true

            // 切斷玩家控制
            input.off(Input.EventType.TOUCH_MOVE, this.onTouchMove, this)
            input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this)
            this.node.setPosition(0, -365)
        }, this)

        // 每隔1秒更新一次角色位置
        this.schedule(() => {
            // 角色跟随遥感移动
            let rolePos = this.role.position

            let posA = this.node.getPosition();
            let posB = new Vec3(0, -365, 0)

            let direction = posB.subtract(posA).normalize().multiplyScalar(-1);

            this.speed = this.getRandom(200, 220)

            this.role.setPosition(
                rolePos.x + direction.x * this.speed,
                rolePos.y + direction.y * this.speed
            );
        }, 0.6)
    }

    onTouchMove(event) {

        let touchPos = event.getUILocation();

        let uiNodePos = this.uiTransform.convertToNodeSpaceAR(new Vec3(touchPos.x, touchPos.y, 0));

        let mainJoystickPos = new Vec2(uiNodePos.x, uiNodePos.y)
        let distance = Vec2.distance(mainJoystickPos, this.joystickCenter)

        if (distance <= this.joystickBgWidth / 2) {
            this.node.setPosition(uiNodePos.x, uiNodePos.y)
        } else {
            let angle = Math.atan2(uiNodePos.y - this.joystickCenter.y, uiNodePos.x - this.joystickCenter.x);

            let offsetX = Math.cos(angle) * this.joystickBgWidth / 2;
            let offsetY = Math.sin(angle) * this.joystickBgWidth / 2;

            this.node.setPosition(this.joystickCenter.x + offsetX, this.joystickCenter.y + offsetY);
        }
    }

    onTouchEnd() {
        this.node.setPosition(this.joystickCenter.x, this.joystickCenter.y)
    }

    update(deltaTime: number) {
        // 改变角色的方向
        if (this.node.position.x < 0 && this.isChangeDirection) {
            this.isChangeDirection = false
            this.role.setScale(-this.scale, this.scale)
        } else if (this.node.position.x > 0 && !this.isChangeDirection) {
            this.isChangeDirection = true
            this.role.setScale(this.scale, this.scale)
        }
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

