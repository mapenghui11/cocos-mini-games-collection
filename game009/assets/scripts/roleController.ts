import { _decorator, Button, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Label, Node, ProgressBar, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {
    roleHp: number = 100;

    diamondNum: number = 0;

    allPlayerDiamonds: number = 0;

    @property(Node)
    reviveSuccessPopup: Node = null;

    @property(ProgressBar)
    heroHpBar: ProgressBar = null;

    @property(Label)
    showDiamondLabel: Label = null;

    @property(Label)
    showDiamondLabel2: Label = null;

    @property(Node)
    mainJoystick: Node = null;

    @property(Label)
    killEnemyLabel: Label = null;

    @property(Node)
    reviveButton: Node = null;

    start() {
        this.node.setSiblingIndex(3)

        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        director.on('targetEnemyIndex', this.setBulletPos, this)
        director.on('addDiamond', () => {
            this.diamondNum++
            this.showDiamondLabel.string = this.diamondNum.toString()
            this.showDiamondLabel2.string = this.diamondNum.toString()
        }, this)
    }

    setBulletPos() {
        director.emit('setBulletPos', this.node.scale.x)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 3) {
            if (this.mainJoystick) {
                if (this.mainJoystick.position.x !== 0 && this.mainJoystick.position.y !== -750) {
                    this.roleHp = this.roleHp - 0.02;
                } else {
                    this.roleHp = this.roleHp - 5;
                }
            }

            if (this.roleHp <= 0) {

                director.emit('revive')

                // 是否启用复活按钮
                let keyNum = sys.localStorage.getItem('mph004-keyNum')
                console.log('keyNum', keyNum)
                if (keyNum < 100 && this.reviveButton) {
                    this.reviveButton.active = false;
                } else if (keyNum >= 100 && this.reviveButton) {
                    this.reviveButton.active = true;
                }

                // 展示游戏失败弹窗
                let failPopup = director.getScene().getChildByPath('Canvas/emptySprite/Camera/failPopup')
                failPopup.active = true;
            }

            if (this.heroHpBar) {
                this.heroHpBar.progress = this.roleHp / 100
            }
        }
    }

    onClickRevive() {
        let failPopup = director.getScene().getChildByPath('Canvas/emptySprite/Camera/failPopup')
        failPopup.active = false;

        this.roleHp = 100;
        this.heroHpBar.progress = 1

        director.emit('revive_move')

        let keyNum = parseInt(sys.localStorage.getItem('mph004-keyNum'))
        let newKeyNum = keyNum - 100
        sys.localStorage.setItem('mph004-keyNum', newKeyNum)

        this.reviveSuccessPopup.active = true;
        this.scheduleOnce(()=>{
            this.reviveSuccessPopup.active = false;
        }, 1);
    }
}



