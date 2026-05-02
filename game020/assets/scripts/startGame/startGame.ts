import { _decorator, Component, director, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('startGame')
export class startGame extends Component {

    startGame() {
        director.loadScene('selectLevel')
    }

}

