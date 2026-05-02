import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('toAddAttributes')
export class toAddAttributes extends Component {
    toAddAttributes() {
        director.loadScene('addAttributes')
    }

    update(deltaTime: number) {
        
    }
}


