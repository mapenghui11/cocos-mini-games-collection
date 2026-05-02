import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    backToSelectLevel() {
        director.loadScene("selectLevel")
    }

    enterPropsMarket() {
        director.loadScene("propsMarket")
    }

    starMarket() {
        director.loadScene("starMarket")
    }

}

