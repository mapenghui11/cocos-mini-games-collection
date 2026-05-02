import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('selectLevel')
export class selectLevel extends Component {


    level1() {
        director.loadScene('game0')
    }

    level2() {
        director.loadScene('game1')
    }

    level3() {
        director.loadScene('game2')
    }

    level4() {
        director.loadScene('game3')
    }

    level5() {
        director.loadScene('game4')
    }

    level6() {
        
    }

    level7() {
        
    }

    level8() {
        
    }
}


