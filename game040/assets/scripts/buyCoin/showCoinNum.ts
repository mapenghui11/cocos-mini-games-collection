import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showCoinNum')
export class showCoinNum extends Component {
    start() {
        let coinNum = sys.localStorage.getItem('game040-coinNum')
        console.log('coinNum', coinNum)
        let coinContainer = director.getScene().getChildByPath('Canvas/coinContainer/Label')
        coinContainer.getComponent(Label).string = `${coinNum}`
    }

    update(deltaTime: number) {
        
    }
}

