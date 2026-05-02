import { _decorator, Component, director, find, instantiate, Label, math, Node, Prefab } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bgController')
export class bgController extends Component {

    // 生成地图数量
    mapNum: number = 40;
    // 地图的移动速度
    speed: number = 80;
    // 跳过生成平台的概率
    createPlatformProbability: number = 100
    // 在平台上生成怪物的概率
    createEnemyProbability: number = 12
    // 在平台上生成金币的概率
    createBallProbability: number = 2

    // 单张地图生成障碍物的数量
    obstacleNum: number = 10;

    // 单张地图生成奖励的数量
    ballNum: number = 3;

    gameOver: boolean = false

    @property(Label)
    showHighLabel: Label = null;

    @property(Prefab)
    bg: Prefab = null;

    @property(Prefab)
    ball: Prefab = null;

    @property(Prefab)
    enemy: Prefab = null;

    @property(Prefab)
    obstacle: Prefab = null;

    @property(Prefab)
    platform: Prefab = null;

    platformScaleX: Array<number> = [1.5, 2, 2.5]

    platformRandomY: Array<number> = [-500, -300, -100, 100, 300, 500]

    start() {
        // 生成地图
        for (let i = 1; i < this.mapNum + 3; i++) {
            let bg = instantiate(this.bg)
            bg.setParent(find('Canvas/allBg'));
            bg.setPosition(0, i * 1136);
        }

        // 生成平台：xy坐标随机；角度随机；缩放随机
        for (let j = 0; j < this.mapNum; j++) {
            for (let k = 0; k < this.platformRandomY.length; k++) {
                if (j === 0) {
                    if (k === 0 || k === 1) {
                        continue
                    }
                }
                // 随机长度
                let randomScaleXIndex = this.getRandom(0, 2)
                if (randomScaleXIndex > 0) {
                    let platform = instantiate(this.platform)
                    platform.setParent(find('Canvas/allBg'));
                    platform.setScale(this.platformScaleX[randomScaleXIndex], 1)
                    platform.setPosition(this.getRandom(-74, 74), j * 1136 + this.platformRandomY[k])

                    if (randomScaleXIndex === 3 && this.getRandom(1, 5) === 1) {
                        platform.angle = 15
                    }
                    // 是否在平台上生成怪物
                    if (this.getRandom(1, this.createEnemyProbability) !== 1) {
                        let enemy = instantiate(this.enemy)
                        enemy.setParent(find('Canvas/allBg'));
                        enemy.setPosition(platform.position.x, platform.position.y + 100)
                    }

                    // 是否在平台上生成龙珠
                    if (this.getRandom(0, this.createBallProbability) === 1) {
                        let ball = instantiate(this.ball)
                        ball.setParent(find('Canvas/allBg'));
                        ball.setPosition(platform.position.x, platform.position.y + 30)
                    }

                } else {
                    if (this.getRandom(0, 2) !== 0) {
                        // 生成两端的短平台
                        let platform = instantiate(this.platform)
                        platform.setParent(find('Canvas/allBg'));
                        platform.setPosition(-184, j * 1136 + this.platformRandomY[k])

                        let platform2 = instantiate(this.platform)
                        platform2.setParent(find('Canvas/allBg'));
                        platform2.setPosition(184, j * 1136 + this.platformRandomY[k])

                        // 是否在平台上生成怪物
                        if (this.getRandom(0, this.createEnemyProbability) === 1) {
                            let enemy = instantiate(this.enemy)
                            enemy.setParent(find('Canvas/allBg'));

                            if (this.getRandom(0, 1) === 0) {
                                enemy.setPosition(platform.position.x, platform.position.y + 100)
                            } else {
                                enemy.setPosition(platform2.position.x, platform2.position.y + 100)
                            }
                        }

                        if (this.getRandom(0, this.createBallProbability) === 1) {
                            let ball = instantiate(this.ball)
                            ball.setParent(find('Canvas/allBg'));

                            if (this.getRandom(0, 1) === 0) {
                                ball.setPosition(platform.position.x, platform.position.y + 30)
                            } else {
                                ball.setPosition(platform2.position.x, platform2.position.y + 30)
                            }
                        }

                    } else {
                        // 生成一个随机位置的短平台
                        let platform = instantiate(this.platform)
                        platform.setParent(find('Canvas/allBg'));
                        platform.setPosition(this.getRandom(-184, 184), j * 1136 + this.platformRandomY[k])

                        // 是否在平台上生成龙珠
                        if (this.getRandom(0, this.createBallProbability) === 1) {
                            let ball = instantiate(this.ball)
                            ball.setParent(find('Canvas/allBg'));
                            ball.setPosition(platform.position.x, platform.position.y + 30)
                        }

                        // 是否在平台上生成怪物
                        if (this.getRandom(1, this.createEnemyProbability) !== 1) {
                            let enemy = instantiate(this.enemy)
                            enemy.setParent(find('Canvas/allBg'));
                            enemy.setPosition(platform.position.x, platform.position.y + 100)
                        }
                    }
                }
            }
        }

        // 生成障碍物
        for (let p = 0; p < this.mapNum; p++) {
            for (let q = 0; q < this.obstacleNum; q++) {
                let obstacle = instantiate(this.obstacle)
                obstacle.setParent(find('Canvas/allBg'));
                // 生成在左边
                if (this.getRandom(0, 1) === 1) {
                    obstacle.setPosition(-266, p * 1136 + this.platformRandomY[this.getRandom(0, 5)] + 50)
                } else {
                    obstacle.setPosition(266, p * 1136 + this.platformRandomY[this.getRandom(0, 5)] + 50)
                }
            }
        }

        director.on('isGameOver', () => {
            this.gameOver = true
        })
    }

    update(deltaTime: number) {
        if (!this.gameOver) {
            this.node.setPosition(0, this.node.position.y - this.speed * deltaTime)
        }
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

