import { _decorator, Component, find, instantiate, Node, Prefab, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemyManager')
export class enemyManager extends Component {

    @property(Prefab)
    enemy: Prefab = null;

    // 地图拼接数量
    mapNumber = 15;

    // 单张地图高度
    bgHigh: number = 5302
    bgWidth: number = 4248

    // 手机屏幕高度
    cameraHigh: number = 1136

    onLoad() {
        let curLevel = sys.localStorage.getItem('game020-curLevel')
        if (curLevel === '2') {
            this.mapNumber = 20;
        } else if (curLevel === '3') {
            this.mapNumber = 30;
        } else if (curLevel === '4') {
            this.mapNumber = 40;
        } else if (curLevel === '5') {
            this.mapNumber = 50;
        }
    }

    start() {
        for (let i = 1; i < this.mapNumber; i++) {
            // 计算敌人生成的随机数
            let targetEnemyPosY = this.getRandom((i-1)*this.bgHigh + this.cameraHigh, this.bgHigh * i)
            let targetEnemyPosX = this.getRandom(-1000, 1000)
            // 生成敌人预制体
            let enemy = instantiate(this.enemy);
            enemy.setParent(find('Canvas'));
            enemy.setPosition(targetEnemyPosX, targetEnemyPosY)
        }
    }

    update(deltaTime: number) {
        
    }

    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

