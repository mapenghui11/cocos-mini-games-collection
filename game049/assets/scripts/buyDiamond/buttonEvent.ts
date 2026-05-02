import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Label)
    diamondNumLabel: Label = null

    start() {
        let diamondNum = sys.localStorage.getItem('game049-diamondNum')
        this.diamondNumLabel.string = `${diamondNum}`
    }

    backButton() {
        director.loadScene('market')
    }
}

