import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Label, macro, Node, ProgressBar, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {

    roleHp: number = 100;

    diamondNum: number = 0;

    allPlayerDiamonds: number = 0;

    @property(ProgressBar)
    heroHpBar: ProgressBar = null;

    @property(Label)
    showDiamondLabel: Label = null;

    @property(Node)
    mainJoystick: Node = null;

    @property(Label)
    getDiamondLabel: Label = null;

    @property(Label)
    killEnemyLabel: Label = null;

    start() {
        console.log(this.roleHp)

        this.node.setSiblingIndex(3)

        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        this.allPlayerDiamonds = parseInt(sys.localStorage.getItem('mph003-diamondNum'))
        console.log('this.allPlayerDiamonds', this.allPlayerDiamonds, typeof(this.allPlayerDiamonds))
        if (this.allPlayerDiamonds === null) {
            this.allPlayerDiamonds = 0
            console.log('this.allPlayerDiamonds b', this.allPlayerDiamonds, typeof(this.allPlayerDiamonds))
        }

        director.on('targetEnemyIndex', this.setBulletPos, this)
        director.on('addDiamond', () => {
            if (this.diamondNum === 0) {
                this.diamondNum = 1
            }
            this.diamondNum++
            this.showDiamondLabel.string = (this.diamondNum - 1).toString()
        }, this)
    }

    setBulletPos() {
        director.emit('setBulletPos', this.node.scale.x)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 3) {
            if (this.mainJoystick) {
                if (this.mainJoystick.position.x !== -380 && this.mainJoystick.position.y !== -145) {
                    this.roleHp = this.roleHp - 0.02;
                } else {
                    this.roleHp = this.roleHp - 5;
                }
            }

            if (this.roleHp <= 0) {
                
                this.scheduleOnce(() => {
                    this.node.destroy();
                }, 0);
                // 发送消息获取击杀小怪数量
                director.emit('getKillEnemyNum')
                // 展示游戏失败弹窗
                let failPopup = director.getScene().getChildByPath('Canvas/fail')
                failPopup.active = true;
                // 展示游戏中获取的钻石数量
                if (this.getDiamondLabel) {
                    this.getDiamondLabel.string = this.diamondNum.toString()
                }
                this.allPlayerDiamonds = this.allPlayerDiamonds + this.diamondNum

                sys.localStorage.setItem('mph003-diamondNum', this.allPlayerDiamonds)
                console.log('mph003-diamondNum', parseInt(sys.localStorage.getItem('mph003-diamondNum')))
            }

            if (this.heroHpBar) {
                this.heroHpBar.progress = this.roleHp / 100
            }
        }
    }

    update(deltaTime: number) {

    }
}


