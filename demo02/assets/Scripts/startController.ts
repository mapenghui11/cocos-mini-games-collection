import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('startController')
export class startController extends Component {
    startGame() {
        director.loadScene('game');
    }

    // backView() {
    //     director.loadScene('main menu');
    // }

    update(deltaTime: number) {
        
    }
}


