import { _decorator, Component, director, Label, Node, sys } from 'cc';
import { loading } from '../buyCoin/loading';
const { ccclass, property } = _decorator;

@ccclass('roleController')
export class roleController extends Component {

    killNum: number = 0
    attackCount: number = 10

    moveSpeed: number = 2

    isGameOver: boolean = false

    curDistance: number = 0;

    distanceTarget: number = 2000;
    killNumTarget: number = 5;

    reviveNum: number = 0

    @property(Label)
    killNumLabel: Label = null;

    @property(Label)
    curLevelLabel: Label = null;

    @property(Label)
    killNumLabel2: Label = null;

    @property(Label)
    curScoreLabel: Label = null;

    @property(Label)
    killNumLabel3: Label = null;

    @property(Label)
    distanceLabel: Label = null;

    @property(Label)
    reviveNumLabel: Label = null;

    @property(Label)
    curDistanceLabel: Label = null;

    onLoad() {

        let curLevel = parseInt(sys.localStorage.getItem('game052-curLevel'))
        for (let i = 1; i < 6; i++) {
            if (i === curLevel) {
                this.distanceTarget *= i
                this.killNumTarget *= i
            }
        }

        this.reviveNum = parseInt(sys.localStorage.getItem('game052-reviveNum'))
        this.reviveNumLabel.string = `${this.reviveNum}`

        // 关闭通关目标
        let allCondition = director.getScene().getChildByPath('Canvas/emptyNode/Camera/allCondition')

        allCondition.getChildByPath('condition1/Label').getComponent(Label).string = `擊殺 x ${this.killNumTarget}`
        allCondition.getChildByPath('condition2/Label').getComponent(Label).string = `距離 x ${this.distanceTarget}`

        this.scheduleOnce(() => {
            allCondition.active = false
        }, 5)

        console.log(`当前关卡：${curLevel}, 目标距离：${this.distanceTarget}, 目标击杀：${this.killNumTarget}`)
    }

    start() {
        director.on('roleDie', () => {
            this.isGameOver = true

            if (this.reviveNum > 0) {

                this.scheduleOnce(() => {
                    this.isGameOver = false
                    this.reviveNum --
                    this.reviveNumLabel.string = `${this.reviveNum}`
                    sys.localStorage.setItem('game052-reviveNum', this.reviveNum)
                    director.emit('roleRevive')
                }, 1)
            } else {

                this.scheduleOnce(() => {
                    this.gameOver(0)
                }, 1)
            }
        }, this)

        director.on('killEnemy', () => {
            this.killNum++
            this.killNumLabel.string = `${this.killNum}`
        }, this)

        this.schedule(() => {
            this.curDistanceLabel.string = `${this.curDistance}`
        }, 0.5)
    }

    gameOver(result: number) {

        director.emit('gameOver')

        let settlementBg = director.getScene().getChildByPath('Canvas/emptyNode/Camera/settlementBg')
        let curLevel = parseInt(sys.localStorage.getItem('game052-curLevel'))

        if (result === 1) {
            settlementBg.getChildByName('nextLevelBtn').active = true
            sys.localStorage.setItem('game052-curLevel', curLevel + 1)
        } else {
            settlementBg.getChildByName('restartBtn').active = true
        }

        let goldCoinNum = parseInt(sys.localStorage.getItem('game052-goldCoinNum'))
        sys.localStorage.setItem('game052-goldCoinNum', goldCoinNum + this.killNum)

        this.curLevelLabel.string = `LEVEL ${curLevel}`
        this.killNumLabel2.string = `${this.killNum}`
        this.killNumLabel3.string = `擊殺 ${this.killNum}`
        this.curScoreLabel.string = `${this.curDistance}`
        this.distanceLabel.string = `距離 ${this.curDistance}`

        settlementBg.active = true
    }

    update(deltaTime: number) {
        if (!this.isGameOver) {
            let curPos = this.node.position
            this.curDistance = Math.floor(curPos.x + 200)

            this.node.setPosition(curPos.x + this.moveSpeed, curPos.y)

            if (this.curDistance > this.distanceTarget && this.killNum >= this.killNumTarget) {
                this.isGameOver = true
                this.scheduleOnce(() => {
                    this.gameOver(1)
                }, 1)
            }
        }
    }
}

