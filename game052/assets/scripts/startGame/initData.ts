import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('initData')
export class initData extends Component {
    start() {
        // sys.localStorage.clear()
        // sys.localStorage.setItem('game052-goldCoinNum', 1000)

        let curLevel = sys.localStorage.getItem('game052-curLevel')
        if (curLevel === null) {
            sys.localStorage.setItem('game052-curLevel', 1)
            curLevel = sys.localStorage.getItem('game052-curLevel')
        }

        let curLevelLabel = director.getScene().getChildByPath('Canvas/curLevel/Label')
        curLevelLabel.getComponent(Label).string = curLevel

        let goldCoinNum = sys.localStorage.getItem('game052-goldCoinNum')
        if (goldCoinNum === null) {
            sys.localStorage.setItem('game052-goldCoinNum', 0)
            goldCoinNum = sys.localStorage.getItem('game052-goldCoinNum')
        }

        let goldCoinNumLabel = director.getScene().getChildByPath('Canvas/goldCoinNum/Label')
        goldCoinNumLabel.getComponent(Label).string = goldCoinNum

        let reviveNum = sys.localStorage.getItem('game052-reviveNum')
        if (reviveNum === null) {
            sys.localStorage.setItem('game052-reviveNum', 0)
        }

        let attackLevel = sys.localStorage.getItem('game052-attackLevel')
        if (attackLevel === null) {
            sys.localStorage.setItem('game052-attackLevel', 0)
        }
        
        let bulletLevel = sys.localStorage.getItem('game052-bulletLevel')
        if (bulletLevel === null) {
            sys.localStorage.setItem('game052-bulletLevel', 0)
        }
    }

    update(deltaTime: number) {

        
    }
}

