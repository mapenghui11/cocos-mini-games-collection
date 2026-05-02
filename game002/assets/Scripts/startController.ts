import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('startController')
export class startController extends Component {
    startGame() {
        director.loadScene('game');
    }

    backMain() {
        director.loadScene('startGame');
    }

    update(deltaTime: number) {
        
    }
}


