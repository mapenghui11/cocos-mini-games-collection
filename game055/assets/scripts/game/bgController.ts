import { _decorator, Component, director, find, instantiate, Label, Node, Prefab, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bgController')
export class bgController extends Component {

    speed: number = 150;

    mapNum: number = 5;

    curLevel: number = 1;

    curScore: number = 0;
    
    isGameOver: boolean = false;

    // 预制体资源
    @property(Prefab)
    bg: Prefab = null;

    @property(Prefab)
    obstacle1: Prefab = null;

    @property(Prefab)
    obstacle1_2: Prefab = null;

    @property(Prefab)
    obstacle2: Prefab = null;

    @property(Prefab)
    obstacle3: Prefab = null;

    @property(Prefab)
    obstacle4: Prefab = null;

    onLoad() {
        this.curLevel = parseInt(sys.localStorage.getItem('game055-curLevel'))

        this.mapNum *= this.curLevel
        this.speed += (this.curLevel-1) * 50

        console.log("当前关卡：", this.curLevel, "地图数量", this.mapNum, "地图速度", this.speed)

        if (this.curLevel === 0) {
            this.mapNum = 30
            this.speed = 350
        } else {
            this.mapNum *= this.curLevel
            this.speed += (this.curLevel-1) * 50
        }

        for (let i = 1; i < this.mapNum + 2; i++) {
            let newYPosition = i * 640;

            let bg = instantiate(this.bg)
            bg.setParent(find('Canvas/bg'));
            bg.setPosition(newYPosition, 0);
        }

        // 生成障碍物
        for (let j = 1; j < this.mapNum; j++) {

            let targetObstacle = this.getRandom(1, 4)

            if (targetObstacle === 1) {

                let obstacle1 = instantiate(this.obstacle1)
                obstacle1.setParent(find('Canvas/bg'))
                obstacle1.setPosition((j * 640)-300, -220); 
                
                let obstacle1_2 = instantiate(this.obstacle1_2)
                obstacle1_2.setParent(find('Canvas/bg'))
                obstacle1_2.setPosition((j * 640)+300, 220); 

            } else if (targetObstacle === 2) {

                let obstacle2 = instantiate(this.obstacle2)
                obstacle2.setParent(find('Canvas/bg'))
                obstacle2.setPosition((j * 640)+180, -120); 

            } else if (targetObstacle === 3) {

                let obstacle3 = instantiate(this.obstacle3)
                obstacle3.setParent(find('Canvas/bg'))
                obstacle3.setPosition(j * 640, 0); 

            } else {

                let obstacle4 = instantiate(this.obstacle4)
                obstacle4.setParent(find('Canvas/bg'))
                obstacle4.setPosition(j * 640, 0); 

            }
        }

        let curRole = parseInt(sys.localStorage.getItem('game055-curRole'))
        director.getScene().getChildByPath(`Canvas/allRole/role${curRole}`).active = true
    }

    start() {

        let curScoreLabel = director.getScene().getChildByPath('Canvas/curScoreLabel').getComponent(Label)

        director.on("isGameOver", (isGameOver) => {
            this.isGameOver = isGameOver;
        })

        this.schedule(() => {
            if (!this.isGameOver) {
                this.curScore++
                curScoreLabel.string = `${this.curScore}`
            }
        }, 0.2);
    }

    update(deltaTime: number) {
        if (!this.isGameOver) {
            this.node.setPosition(this.node.position.x - this.speed * deltaTime, 0)
            if (-this.node.position.x >= this.mapNum * 640) {
                this.isGameOver = true
                director.emit('gameSuccess')
            }
        }
    }

    
    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

