import { _decorator, Component, director, find, instantiate, Label, Node, Prefab, sys } from 'cc';
import { roleController } from './roleController';
const { ccclass, property } = _decorator;

@ccclass('bgController')
export class bgController extends Component {

    mapNum: number = 20;

    mapWidth: number = 5664;

    // 单张地图生成的小怪1数量
    createEnemy1Num: number = 5
    // 生成小怪1的范围
    createEnemy1Scope: number = 5000 / this.createEnemy1Num
    // 生成每个小怪1的范围的间距
    enemy1ScopeSpacing: number = 100

    createEnemy2Num: number = 10

    createEnemy3Num: number = 10

    @property(Node)
    curDistance: Node = null;

    @property(Prefab)
    map: Prefab = null;

    @property(Prefab)
    enemy1: Prefab = null;

    @property(Prefab)
    enemy2: Prefab = null;

    @property(Prefab)
    enemy3: Prefab = null;

    @property(Label)
    highestScoreLabel: Label = null;

    onLoad() {
        // 生成地图
        let canvasNode = find('Canvas/bg')
        for (let i = 0; i < this.mapNum; i++) {
            let map = instantiate(this.map)
            let mapPosX = this.mapWidth + i * this.mapWidth
            map.setParent(canvasNode);
            map.setPosition(mapPosX, 0);
        }

        for (let m = 0; m < this.mapNum + 1; m++) {
            let startCreatePosX = m * this.mapWidth

            // 生成小怪1预制体  
            for (let e1 = 0; e1 < this.createEnemy1Num; e1++) {
                let enemy1 = instantiate(this.enemy1)
                enemy1.setParent(canvasNode);

                let randomPosX = this.getRandom((e1 - 1) * this.createEnemy1Scope + this.enemy1ScopeSpacing, 
                                                e1 * this.createEnemy1Scope - this.enemy1ScopeSpacing)
                let randomPosY = this.getRandom(40, 150)

                enemy1.setPosition(startCreatePosX + randomPosX, randomPosY)
            }

            // 生成小怪2预制体  
            for (let e2 = 0; e2 < this.createEnemy2Num; e2++) {
                let randomPosX = this.getRandom(-800, 4200)

                let enemy2 = instantiate(this.enemy2)
                enemy2.setParent(canvasNode);
                enemy2.setPosition(startCreatePosX + randomPosX, -180)
            }

            // 生成小怪3预制体  
            for (let e3 = 0; e3 < this.createEnemy2Num; e3++) {
                let randomPosX = this.getRandom(-800, 4200)

                let enemy3 = instantiate(this.enemy3)
                enemy3.setParent(canvasNode);
                enemy3.setPosition(startCreatePosX + randomPosX, -180)
            }
        }
    }

    start() {
        let totalDistance = this.mapNum * this.mapWidth + 5300
        let role = director.getScene().getChildByPath('Canvas/role')

        let highestScore = parseInt(sys.localStorage.getItem('game044-highestScore'))
        this.highestScoreLabel.string = `${highestScore}`
        
        this.schedule(() => {
            let rage = role.position.x / totalDistance
            this.curDistance.setPosition(-240 + rage * 440, 15)
        }, 0.2)

        this.schedule(() => {
            if (role.position.x >= totalDistance) {
                role.getComponent(roleController).gameOver('success')
            }
        }, 1)
    }

    update(deltaTime: number) {

    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

