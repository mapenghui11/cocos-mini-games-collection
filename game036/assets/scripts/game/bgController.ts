import { _decorator, Button, Component, director, find, instantiate, Label, Node, Prefab, sys } from 'cc';
import { preload } from '../preload/preload';
const { ccclass, property } = _decorator;

@ccclass('bgController')
export class bgController extends Component {

    speed: number = 300;

    isGameOver: boolean = false;

    mapNum: number = 20;

    curScore: number = 0

    curLevel: number = 1;

    // 单个页面生成小球的概率
    isCreateBall: number = 2

    @property(Label)
    curScoreLabel: Label = null;

    @property(Prefab)
    bg: Prefab = null;

    @property(Prefab)
    obstacle: Prefab = null;

    @property(Prefab)
    ball: Prefab = null;

    @property(Button)
    skill1Button: Button = null;

    randomPosY1: Array<number> = [80, 180, 280]
    randomPosY2: Array<number> = [-20, -120, -220]

    randomPosY3: Array<number> = [128, 228, 328]

    onLoad() {
        let curLevel = sys.localStorage.getItem('game036-curLevel')
        this.curLevel = parseInt(curLevel)

        for (let p = 1; p < 5; p++) {
            if (this.curLevel === p) {
                this.mapNum = this.mapNum * p
                this.speed = this.speed + ((p-1) * 100)
            }
        }

        console.log("当前关卡：", this.curLevel, "地图数量", this.mapNum, "地图速度", this.speed)

        let skill1Num = sys.localStorage.getItem('game036-skill1Num')
        if (parseInt(skill1Num) === 1) {
            this.skill1Button.interactable = true
        }

        // 生成地图
        for (let i = 1; i < this.mapNum + 3; i++) {
            let bg = instantiate(this.bg)
            bg.setParent(find('Canvas/bg'));
            let newYPosition = i * 640;
            bg.setPosition(newYPosition, 0);
        }

        // 生成障碍物
        for (let j = 1; j < this.mapNum; j++) {
            let randomY1 = this.getRandom(0, 2)
            let obstacle = instantiate(this.obstacle)
            obstacle.setParent(find('Canvas/bg'));
            obstacle.setPosition(j * 640, this.randomPosY1[randomY1]);

            let randomY2 = this.getRandom(0, 2)
            let obstacl2 = instantiate(this.obstacle)
            obstacl2.setParent(find('Canvas/bg'));
            obstacl2.setPosition(j * 640, this.randomPosY2[randomY2]);
        }

        // 生成小球
        for (let k = 1; k < this.mapNum; k++) {
            if (this.getRandom(0, this.isCreateBall) === 0) {
                let randomY3 = this.getRandom(0, 2)
                let ball = instantiate(this.ball)
                ball.setParent(find('Canvas/bg'));
                ball.setPosition(k * 640 + this.getRandom(-169, 160), this.randomPosY3[randomY3]);
            }
        }
    }

    start() {
        director.on("isGameOver", (isGameOver) => {
            this.isGameOver = isGameOver;
        })

        let bestScore = sys.localStorage.getItem('game036-bestScore')
        if (bestScore === null) {
            sys.localStorage.setItem('game036-bestScore', 0)
        }

        this.schedule(() => {
            if (!this.isGameOver) {
                this.curScore++
                this.curScoreLabel.string = `${this.curScore}`
            }
        }, 0.2);
    }

    update(deltaTime: number) {
        if (!this.isGameOver) {
            this.node.setPosition(this.node.position.x - this.speed * deltaTime, 0)
            if (-this.node.position.x >= this.mapNum * 640) {
                director.emit('gameSuccess')
                this.isGameOver = true
            }
        }
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    skill1() {
        this.speed -= 50 * this.curLevel
        this.skill1Button.interactable = false
    }
}


