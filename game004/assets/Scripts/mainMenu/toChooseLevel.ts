import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('toChooseLevel')
export class toChooseLevel extends Component {
    toSelectLevel() {
        director.loadScene('selectLevel')
    }

    update(deltaTime: number) {
        
    }
}


