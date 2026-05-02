import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('toMarket')
export class toMarket extends Component {
    toMarket() {
        director.loadScene('buyDiamond');
    }

    toMenu() {
        director.loadScene('mainMenu');
    }

    update(deltaTime: number) {
        
    }
}


