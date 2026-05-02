import { _decorator, Component, find, instantiate, Node, Prefab, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('coinManager')
export class coinManager extends Component {

    @property(Prefab)
    goldCoin: Prefab = null;

    createCoinNum: number = 0;

    coinPosX: Array<number> = null;
    coinPosY: Array<number> = null;

    start() {

        let curLevel = parseInt(sys.localStorage.getItem('game058-curLevel'))

        if (curLevel === 1) {

            this.createCoinNum = 2
            this.coinPosX = [0, 0]
            this.coinPosY = [260, -260]

        } else if (curLevel === 2) {
            this.createCoinNum = 4
            this.coinPosX = [0, 0, 0, 0]
            this.coinPosY = [-150, 0, 150, 300]
        } else if (curLevel === 3) {
            this.createCoinNum = 4
            this.coinPosX = [130, -120, 130, -120]
            this.coinPosY = [-300, -50, 180, 380]
        } else if (curLevel === 4) {
            this.createCoinNum = 4
            this.coinPosX = [-160, 160, 160, -160]
            this.coinPosY = [-320, -320, 350, 350]
        } else if (curLevel === 5) {
            this.createCoinNum = 3
            this.coinPosX = [0, 0, 200]
            this.coinPosY = [420, 120, 0]
        }

        for (let i = 0; i < this.createCoinNum; i++) {
            let goldCoin = instantiate(this.goldCoin)
            goldCoin.setParent(find('Canvas'))
            goldCoin.setSiblingIndex(2)
            goldCoin.setPosition(this.coinPosX[i], this.coinPosY[i])
        }
        
    }

    update(deltaTime: number) {
        
    }
}

