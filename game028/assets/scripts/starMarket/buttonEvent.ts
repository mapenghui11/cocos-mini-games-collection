import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('buttonEvent')
export class buttonEvent extends Component {

    backToSelectLevel() {
        director.loadScene("selectLevel2")
    }

    enterPropsMarket() {
        director.loadScene("propsMarket")
    }

}

