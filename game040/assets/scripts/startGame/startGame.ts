import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('startGame')
export class startGame extends Component {
    enterGame() {
        director.loadScene('selectLevel')
    }
}

