import { _decorator, Component, find, instantiate, Node, Prefab, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('starManager')
export class starManager extends Component {
    
    @property(Prefab)
    star: Prefab = null;

    // 生成星星的数量
    createStarNum = 300;

    // 地图拼接数量
    mapNum = 10;

    // 单张地图高度
    bgHigh: number = 5302
    bgWidth: number = 4248

    // 手机屏幕高度
    cameraHigh: number = 1136
        
    onLoad() {
        let curLevel = sys.localStorage.getItem('game020-curLevel')
        if (curLevel === '2') {
            this.mapNum = 20;
        } else if (curLevel === '3') {
            this.mapNum = 30;
        } else if (curLevel === '4') {
            this.mapNum = 40;
        } else if (curLevel === '5') {
            this.mapNum = 50;
        }
    }

    start() {
        for (let i = 1; i < this.createStarNum; i++) {
            
            let targetStarPosX = this.getRandom(-1000, 1000)
            let targetStarPosY = this.getRandom(this.bgHigh / 4, this.bgHigh * this.mapNum)

            let starSize = this.getRandom(0.6, 0.8)

            let star = instantiate(this.star);
            star.setParent(find('Canvas'));
            star.setScale(starSize, starSize)
            star.setSiblingIndex(1);
            star.setPosition(targetStarPosX, targetStarPosY)
        }
    }

    getRandom(min, max) {
        return Math.random() * (max - min) + min;
    }
}


