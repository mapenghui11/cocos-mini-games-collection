import { _decorator, Button, Collider2D, Component, Contact2DType, director, ERigidBody2DType, Input, input, IPhysics2DContact, Label, Node, ProgressBar, RigidBody2D, sys, Tween, Vec2, Vec3 } from 'cc';
import { GlobalManager } from '../GlobalManager';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {

    speed: number = 3000

    roleScale: Vec3 = new Vec3(0, 0, 0);

    curScore: number = 0

    curStarNum: number = 0

    skillProgress: number = 0

    curScoreLabel: Label = null

    skillButton: Button = null;

    skillProgressBar: ProgressBar = null;

    skillTimeProgressBar: ProgressBar = null;

    start() {
        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this)

        this.roleScale = this.node.scale

        let collider = this.node.getComponent(Collider2D)
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this)

        this.skillButton = director.getScene().getChildByPath('Canvas/skillButton').getComponent(Button)
        this.skillProgressBar = director.getScene().getChildByPath('Canvas/starNumContainer').getComponent(ProgressBar)
        this.skillTimeProgressBar = director.getScene().getChildByPath('Canvas/useSkillProgress').getComponent(ProgressBar)

        this.curScoreLabel = director.getScene().getChildByPath('Canvas/curScore').getComponent(Label)

        // 重置技能按钮
        director.on('useSkill', () => {
            // 重置技能充能
            this.skillProgress = 0
            this.skillProgressBar.progress = 0
            this.skillButton.interactable = false

            this.skillTimeProgressBar.progress = 1
            // 开启无敌状态
            this.node.getComponent(RigidBody2D).type = ERigidBody2DType.Static
            // 创建动画，关闭无敌状态
            let tween = new Tween(this.skillTimeProgressBar)
            tween.to(5, { progress: 0 }, {
                onComplete: () => {
                    this.node.getComponent(RigidBody2D).type = ERigidBody2DType.Dynamic
                }
            }).start();

        }, this)

        director.on('revive', () => {
            input.on(Input.EventType.TOUCH_START, this.onTouchStart, this)
        }, this)

        this.schedule(() => {
            if (GlobalManager.getInstance().isMapMove && this.curScoreLabel) {
                this.curScore++
                this.curScoreLabel.string = `${this.curScore}`
            }
        }, 0.5);
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 1) {

            this.gameOver()

        } else if (box_collier.tag === 2) {

            this.scheduleOnce(() => {
                this.curStarNum++
                box_collier.node.destroy()

                if (this.skillProgress < 5) {
                    this.skillProgress++
                    this.skillProgressBar.progress = this.skillProgress * 0.2

                    if (this.skillProgress === 5) {
                        this.skillButton.interactable = true
                        this.skillTimeProgressBar.progress = 1
                    }
                }
            }, 0)
        }
    }

    onTouchStart() {
        let targetX = this.node.position.x > 0 ? -280 : 280;
        let scaleX = this.node.position.x > 0 ? -this.roleScale.x : Math.abs(this.roleScale.x);
        let distance = Math.abs(targetX) === 280 ? 540 : 270;

        this.node.setScale(scaleX, this.roleScale.y)
        new Tween(this.node)
            .to(distance / this.speed, { position: new Vec3(targetX, 0, 0) })
            .start();
    }

    gameOver() {
        // 全部节点停止移动
        GlobalManager.getInstance().isMapMove = false;

        // 关闭监听
        input.off(Input.EventType.TOUCH_START, this.onTouchStart, this)

        let highestScore = sys.localStorage.getItem('game045-highestScore')

        // 记录最高分
        if (parseInt(highestScore) < this.curScore) {
            sys.localStorage.setItem('game045-highestScore', this.curScore)
            highestScore = sys.localStorage.getItem('game045-highestScore')
        }

        // 显示结算信息
        let settlementBg = director.getScene().getChildByPath('Canvas/settlementBg')

        let highestScoreLabel = settlementBg.getChildByName('highestScoreLabel')
        highestScoreLabel.getComponent(Label).string = `最高分數 ${highestScore}`

        let curScoreLabel = settlementBg.getChildByName('curScoreLabel')
        curScoreLabel.getComponent(Label).string = `當前分數 ${this.curScore}`

        let starNumLabel = settlementBg.getChildByPath('star/starNum')
        starNumLabel.getComponent(Label).string = `${this.curStarNum}`

        settlementBg.active = true

        // 保存获得的星星
        let starNum = parseInt(sys.localStorage.getItem('game045-starNum'))
        sys.localStorage.setItem('game045-starNum', starNum + this.curStarNum)
        this.curStarNum = 0
    }

    update(deltaTime: number) {

    }
}

