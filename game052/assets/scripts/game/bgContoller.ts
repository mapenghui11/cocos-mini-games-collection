import { _decorator, Component, director, find, instantiate, Label, Node, Prefab, Tween, tween, UIOpacity } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('bgContoller')
export class bgContoller extends Component {
    mapNum: number = 5;  // 10

    mapWidth: number = 2947 * 2;

    createEnemy1Num: number = 5 
    createEnemy1Scope: number = 5000 / this.createEnemy1Num
    enemy1ScopeSpacing: number = 100

    createEnemy2Num: number = 3  

    createEnemy3Num: number = 6
    createEnemy3Scope: number = 5000 / this.createEnemy3Num
    enemy3ScopeSpacing: number = 100

    @property(Prefab)
    map: Prefab = null;

    @property(Prefab)
    enemy1: Prefab = null;

    @property(Prefab)
    enemy2: Prefab = null;

    @property(Prefab)
    enemy3: Prefab = null;

    enemy2PosMin: Array<number> = [-500, 1000, 2800]
    enemy2PosMax: Array<number> = [500, 2000, 3800]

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

            // 生成小怪2预制体  
            for (let e2 = 0; e2 < this.createEnemy2Num; e2++) {

                let randomPosX = this.getRandom(this.enemy2PosMin[e2], this.enemy2PosMax[e2])

                let enemy2 = instantiate(this.enemy2)
                enemy2.setParent(canvasNode);
                enemy2.setPosition(startCreatePosX + randomPosX, 40)
                console.log(startCreatePosX + randomPosX)
            }

            // 生成小怪1预制体  
            for (let e1 = 0; e1 < this.createEnemy1Num; e1++) {

                let randomPosX = this.getRandom((e1 - 1) * this.createEnemy1Scope + this.enemy1ScopeSpacing,
                    e1 * this.createEnemy1Scope - this.enemy1ScopeSpacing)
                let enemy1 = instantiate(this.enemy1)
                enemy1.setParent(canvasNode);
                enemy1.setPosition(startCreatePosX + randomPosX, 150)
            }

            // 生成小怪3预制体  
            for (let e3 = 0; e3 < this.createEnemy2Num; e3++) {

                let randomPosX = this.getRandom((e3 - 1) * this.createEnemy3Scope + this.enemy3ScopeSpacing,
                    e3 * this.createEnemy3Scope - this.enemy3ScopeSpacing)

                let enemy3 = instantiate(this.enemy3)
                enemy3.setParent(canvasNode);
                enemy3.setPosition(startCreatePosX + randomPosX, -180)
            }
        }
    }

    start() {

    }

    update(deltaTime: number) {

    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

