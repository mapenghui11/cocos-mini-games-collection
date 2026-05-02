import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('backToMenu')
export class backToMenu extends Component {

    backToMenu() {
        director.loadScene('mainMenu')
    }

    update(deltaTime: number) {
        
    }
}


