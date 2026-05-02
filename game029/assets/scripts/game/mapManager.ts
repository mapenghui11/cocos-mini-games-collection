import { _decorator, Component, director, find, instantiate, Label, Node, Prefab, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('mapManager')
export class mapManager extends Component {

    @property(Prefab)
    map: Prefab = null;

    @property(Prefab)
    obstacle: Prefab = null;

    @property(Prefab)
    star: Prefab = null;

    @property(Prefab)
    ballArr: Prefab[] = [];

    @property(Prefab)
    blackBallArr: Prefab[] = [];

    @property(Label)
    playTimeLabel: Label = null;

    mapNum: number = 11;

    playTime: number = 0;

    gameOver: boolean = false

    // 单张地图生成的星星数量
    starNum: number = 2;
    // 单张地图生成的补给数量
    ballNum: number = 5;
    // 单张地图生成的障碍物数量
    obstacleNum: number = 4;

    // 地图的高度
    mapHigh: number = 1290;
    // 地图的移动速度
    mapMoveSpeed: number = 400

    // 是否允许地图移动
    isAllowMapMove: boolean = true

    // 生成随机黑色龙珠的概率，值越大，生成的随机黑色龙珠越多
    randomBlackBallProbability = 2

    // 固定黑色龙珠的位置数组
    blackBallPosX = [-256, -128, 0, 128, 256]

    // 随机黑色龙珠的位置数组
    obstaclePosX = [-256, -128, 0, 128, 256]
    obstaclePosY = [774, 1032, 1548, 1806]
    // 补给龙珠的位置数组
    ballPosX = [-256, -128, 0, 128, 256]
    ballPosY = [774, 1032, 1290, 1548, 1806]
    // 障碍物2的位置数组
    obstacle2PosX = [-192, -64, 64, 192]
    obstacle2PosY = [903, 1161, 1419, 1677]

    levelSuccessPos:number = -13800

    onLoad() {

        let curLevel = sys.localStorage.getItem('game029-curLevel')

        if (curLevel === '2') {
            this.ballNum = 4;
            this.mapNum = 21;
            this.randomBlackBallProbability = 3
            this.levelSuccessPos = -26600
        } else if (curLevel === '3') {
            this.ballNum = 3;
            this.mapNum = 31;
            this.randomBlackBallProbability = 4
            this.levelSuccessPos = -40000
        } else if (curLevel === '4') {
            this.ballNum = 2;
            this.mapNum = 41;
            this.obstacleNum = 5;
            this.randomBlackBallProbability = 4
            this.levelSuccessPos = -54000
        } else if (curLevel === '5') {
            this.ballNum = 0;
            this.mapNum = 51;
            this.obstacleNum = 5;
            this.randomBlackBallProbability = 5
            this.levelSuccessPos = -68000
        }

        console.log(`当前关卡：${curLevel} 补给数量: ${this.ballNum} 生成随机黑色龙珠概率: ${this.randomBlackBallProbability} 障碍物数量：${this.obstacleNum}`)

        // 生成角色
        let currentRole = sys.localStorage.getItem("game029-currentRole")
        if (currentRole === null) {
            sys.localStorage.setItem("game029-currentRole", 1)
            currentRole = sys.localStorage.getItem("game029-currentRole")
        }
        console.log("当前角色", currentRole)
        let targetRole = director.getScene().getChildByPath(`Canvas/allRole/role${currentRole}`)
        targetRole.active = true

        // 生成地图
        for (let i = 0; i < this.mapNum; i++) {
            let map = instantiate(this.map)
            let targetMapHigh = this.mapHigh + i * this.mapHigh
            map.setParent(find('Canvas/bg'));
            map.setPosition(0, targetMapHigh);

            // 最后一张地图不添加任何节点
            if (i === this.mapNum - 1) {
                break
            }

            // 生成随机补给
            for (let r = 0; r < this.ballNum; r++) {
                let ballPrefab = this.ballArr[this.getRandom(0, 6)]
                let ball = instantiate(ballPrefab)
                ball.setParent(find('Canvas/bg'))
                let randomPosX = this.getRandom(0, 4)
                let randomPosY = this.getRandom(0, 4)
                ball.setPosition(this.ballPosX[randomPosX], this.ballPosY[randomPosY] + i * this.mapHigh)
            }

            // 生成随机星星
            for (let p = 0; p < this.starNum; p++) {
                let star = instantiate(this.star)
                star.setParent(find('Canvas/bg'))
                let randomPosX = this.getRandom(0, 4)
                let randomPosY = this.getRandom(0, 4)
                star.setPosition(this.ballPosX[randomPosX], this.ballPosY[randomPosY] + i * this.mapHigh)
            }

            // 生成随机障碍物
            for (let v = 0; v < this.obstacleNum; v++) {
                let obstacle = instantiate(this.obstacle)
                obstacle.setParent(find('Canvas/bg'))
                let randomPosX = this.getRandom(0, 3)
                let randomPosY = this.getRandom(0, 3)
                obstacle.setPosition(this.obstacle2PosX[randomPosX], this.obstacle2PosY[randomPosY] + i * this.mapHigh)
            }

            // 生成固定障碍物行
            for (let j = 0; j < 5; j++) {
                let index = this.getRandom(0, 6)
                let blackBallPrefab = this.blackBallArr[index]
                let blackBall = instantiate(blackBallPrefab)
                blackBall.setParent(find('Canvas/bg'))
                blackBall.setPosition(this.blackBallPosX[j], targetMapHigh)
            }

            // 生成随机障碍物行和列
            for (let k = 0; k < 4; k++) {
                // 生成一定范围内的随机数，0不生成行
                let isCreateObstacleRow = this.getRandom(0, this.randomBlackBallProbability)
                if (isCreateObstacleRow === 0) {
                    continue
                } else {
                    // 生成障碍物行
                    let obstacleCount = 0;
                    for (let q = 0; q < 5; q++) {
                        // 生成0/1的随机数，0生成障碍物，1不生成障碍物
                        let isCreateObstacle = this.getRandom(0, 1)
                        if (obstacleCount >= 4) {
                            break;
                        }
                        if (isCreateObstacle === 1) {
                            // 生成0-6的随机数，根据随机数去获取要生成的预制体
                            let index = this.getRandom(0, 6)
                            let blackBallPrefab = this.blackBallArr[index]
                            let blackBall = instantiate(blackBallPrefab)
                            blackBall.setParent(find('Canvas/bg'))
                            // 设置障碍物的位置
                            blackBall.setPosition(this.obstaclePosX[q], this.obstaclePosY[k] + i * this.mapHigh)
                            obstacleCount++
                        } else {
                            continue
                        }
                    }
                }
            }
        }
    }

    start() {
        director.on('stopMove', () => {
            this.isAllowMapMove = false
        })
        director.on('startMove', () => {
            this.isAllowMapMove = true
        })
        director.on('useSkill2', () =>{
            this.mapMoveSpeed = 300
        })
        director.on('gameOver', () => {
            this.gameOver = true
        })

        const checkPosition = () => {
            if (this.node.position.y < this.levelSuccessPos) {
                director.emit('gameSuccess');
                this.isAllowMapMove = false;

                // 取消定时器
                this.unschedule(checkPosition);
            }
        };

        // 每0.5秒执行一次定时器逻辑
        this.schedule(checkPosition, 0.5);

        const callback = () => {
            this.playTime++;
            if (this.gameOver) {
                this.unschedule(callback);
                this.playTimeLabel.string = `${this.playTime}s`
            }
        };

        // 每秒执行一次定时器逻辑
        this.schedule(callback, 1);
    }

    update(deltaTime: number) {
        if (this.isAllowMapMove) {
            let curPos = this.node.position
            this.node.setPosition(curPos.x, curPos.y - this.mapMoveSpeed * deltaTime)
        }
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

