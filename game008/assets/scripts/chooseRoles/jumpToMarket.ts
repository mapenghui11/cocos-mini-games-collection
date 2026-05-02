import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('jumpToMarket')
export class jumpToMarket extends Component {
    jumpToMarket() {
        director.loadScene('buyDiamond')
    }

    update(deltaTime: number) {
        
    }
}


