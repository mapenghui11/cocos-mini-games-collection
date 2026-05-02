import { _decorator, Component, director, Label, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('showAssetsNum')
export class showAssetsNum extends Component {

    @property(Label)
    starNum: Label = null;

    @property(Label)
    propsNum01: Label = null;

    @property(Label)
    propsNum02: Label = null;

    @property(Label)
    propsNum03: Label = null;

    @property(Label)
    propsNum04: Label = null;

    @property(Label)
    propsNum05: Label = null;

    @property(Label)
    propsNum06: Label = null;

    protected onLoad(): void {
        // sys.localStorage.clear()
        // sys.localStorage.setItem("game020-starNumber", 10000)
    }

    start() {
        // 设置显示star数量
        // 当获取缓存返回 null 或 undefined 时，将 starNumber 设置为 0
        let starNumber = sys.localStorage.getItem('game020-starNumber')
        if (starNumber === null) {
            starNumber = 0
            sys.localStorage.setItem('game020-starNumber', 0)
        }
        this.starNum.string = starNumber.toString();
    
        // 获取并设置道具数量
        const propKeys = ['game020-skill1Num', 'game020-skill2Num', 'game020-skill3Num', 'game020-skill4Num', 'game020-skill5Num', 'game020-skill6Num'];
        const propLabels = [this.propsNum01, this.propsNum02, this.propsNum03, this.propsNum04, this.propsNum05, this.propsNum06,];
    
        propKeys.forEach((key, index) => {
            let propNumber = sys.localStorage.getItem(key);
            if (propNumber === null) {
                sys.localStorage.setItem(key, 0);
                propLabels[index].string = sys.localStorage.getItem(key)
            } else {
                propLabels[index].string = propNumber.toString();
            }
        
        });
    }

    update(deltaTime: number) {
        
    }
}

