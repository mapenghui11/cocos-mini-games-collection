import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Node)
    scoreRecode: Node = null;

    startGame() {
        director.loadScene('game')
    }

    toMarket() {
        director.loadScene('buyGoidCoin')
    }

    highestRecode() {
        this.scoreRecode.active = true;
    }

    closeHighestRecode() {
        this.scoreRecode.active = false;
    }
}


