import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    @property(Label)
    starNumLabel: Label = null

    start() {
        let starNum = sys.localStorage.getItem('game045-starNum')
        this.starNumLabel.string = `${starNum}`
    }

    backButton() {
        director.loadScene('market')
    }
}

