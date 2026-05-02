import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('backToMarket')
export class backToMarket extends Component {
    backToMarket() {
        director.loadScene('addAttributes')
    }

    update(deltaTime: number) {
        
    }
}


