import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('shopControlller')
export class shopControlller extends Component {
    shopScene() {
        director.loadScene('setRole');
    }

    enterStore() {
        director.loadScene('diamondMarket');
    }

    update(deltaTime: number) {
        
    }
}


