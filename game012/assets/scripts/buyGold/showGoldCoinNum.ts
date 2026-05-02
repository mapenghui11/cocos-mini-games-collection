import { _decorator, Component, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showGoldCoinNum')
export class showGoldCoinNum extends Component {

    @property(Label)
    goldNumContainer: Label = null;

    start() {
        let curGoldCoinNum = sys.localStorage.getItem('game012-goldNum')
        console.log(curGoldCoinNum)
        this.goldNumContainer.string = curGoldCoinNum.toString()
    }

    update(deltaTime: number) {
        
    }
}


