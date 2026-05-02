import { _decorator, Component, director, find, instantiate, Label, macro, Node, PhysicsSystem2D, Prefab, RigidBody2D, sys, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemyController')
export class enemyController extends Component {

    moveSpeed: number = 100;

    enemyHigh: number = 220

    killEnemyNum: number = 0;

    // 随机生成的最小尺寸的小球
    minScale: number = 6;
    // 敌人丢下小球的速度
    enemyAttactSpeed: number = 5;

    gameOver: boolean = false

    @property(Node)
    bg: Node = null;

    @property(Prefab)
    ball: Prefab = null;

    @property(Label)
    killEnemyNumLabel: Label = null;

    onLoad() {
        let curLevel = parseInt(sys.localStorage.getItem('game031-curLevel'))

        for (let i = 1; i < 6; i++) {
            if (curLevel === i) {
                this.enemyAttactSpeed -= i - 1
                this.minScale += i - 1
            }
        }

        console.log('curLevel:', curLevel, 'minScale:', this.minScale, "enemyAttactSpeed", this.enemyAttactSpeed)
    }

    start() {
        this.schedule(() => {
            if (!this.gameOver) {

                let enemyPos = this.node.position

                let ballScale = this.getRandom(this.minScale, 12)

                let ball = instantiate(this.ball);
                ball.setParent(find('Canvas'));
                ball.setSiblingIndex(3)
                ball.setPosition(enemyPos.x, enemyPos.y + 100)
                ball.setScale(ballScale / 10, ballScale / 10)

                ball.getComponent(RigidBody2D).linearVelocity = new Vec2(0, 6);
            }
        }, this.enemyAttactSpeed, macro.REPEAT_FOREVER, 0)

        director.on('gameOver', () => {
            this.gameOver = true
        })

        director.on("destoryBall", () => {
            this.killEnemyNum++
            if (this.killEnemyNumLabel) {
                this.killEnemyNumLabel.string = `${this.killEnemyNum}`
            } else {
                let killEnemyNum = director.getScene().getChildByPath('Canvas/settlementBg/killEnemyNumLabel')
                killEnemyNum.getComponent(Label).string = `${this.killEnemyNum}`
            }
        })
    }

    update(deltaTime: number) {
        if (!this.gameOver) {
            let curPosX = this.node.position.x;
            let scaleX = this.node.scale.x;

            if (curPosX > 230 && scaleX === 1) {
                this.node.setScale(-1, 1);
            } else if (curPosX < -230 && scaleX === -1) {
                this.node.setScale(1, 1);
            }

            let direction = scaleX === 1 ? 1 : -1;
            this.node.setPosition(curPosX + direction * this.moveSpeed * deltaTime, this.enemyHigh);
        }
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

