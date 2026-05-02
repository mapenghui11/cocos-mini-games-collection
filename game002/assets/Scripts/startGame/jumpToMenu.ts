import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('jumpToMenu')
export class jumpToMenu extends Component {

    @property(Node)
    gameRuleShowUp: Node | null = null; 

    jumpToMenu() {
        director.loadScene('main menu');
    }

    showPipup() {
        this.gameRuleShowUp.active = true;
    }

    closePipup() {
        this.gameRuleShowUp.active = false;
    }

    update(deltaTime: number) {
        
    }
}


