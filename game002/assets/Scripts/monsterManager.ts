import { _decorator, Component, director, find, instantiate, macro, Node, Prefab, randomRange } from 'cc';
import { monsterController } from './monsterController';
const { ccclass, property } = _decorator;

@ccclass('monsterManager')
export class monsterManager extends Component {

    monsterNum : number = 0.8;

    speed:number = 100;

    isChangeMonster: boolean = false;

    mixMonster: boolean = false;

    @property({ type: Prefab })
    public monsterPrefab: Prefab | null = null;

    @property({ type: Prefab })
    public monsterPrefab2: Prefab | null = null;

    onLoad() {
        director.on('setMonsterSpeed', this.setMonsterSpeed, this);
    }

    setMonsterSpeed (speed : number, monsterNum: number, mode: number) {
        this.speed = speed;
        this.monsterNum = monsterNum;

        console.log(mode);

        if (mode === 2){
            this.isChangeMonster = true;
        } else if (mode === 3) {
            this.mixMonster = true;
        }
        console.log(this.mixMonster);
    }
 
    start() {
        director.on('OpenDynamic', this.monsterMove, this);
    }

    monsterMove () {

        if (this.isChangeMonster === true) {
            console.log('中等');
            this.schedule(() => {
 
                let enemy = instantiate(this.monsterPrefab2);
          
                enemy.setParent(find('Canvas'));
    
                enemy.setSiblingIndex(3);
    
                enemy.getComponent(monsterController).speed = this.speed
        
                enemy.setPosition(196,randomRange(-160, 180));
     
            }, this.monsterNum, macro.REPEAT_FOREVER, 0);

        } else if (this.mixMonster === true) {

            this.schedule(() => {
                let enemy = instantiate(this.monsterPrefab);
          
                enemy.setParent(find('Canvas'));
    
                enemy.setSiblingIndex(3);
    
                enemy.getComponent(monsterController).speed = this.speed
        
                enemy.setPosition(180,randomRange(-160, 180));
                 
                let enemy2 = instantiate(this.monsterPrefab2);
          
                enemy2.setParent(find('Canvas'));
    
                enemy2.setSiblingIndex(3);
    
                enemy2.getComponent(monsterController).speed = this.speed
        
                enemy2.setPosition(196,randomRange(-160, 180));
     
            }, this.monsterNum * 2, macro.REPEAT_FOREVER, 0);
        } else {
            this.schedule(() => {
 
                let enemy = instantiate(this.monsterPrefab);
          
                enemy.setParent(find('Canvas'));
    
                enemy.setSiblingIndex(3);
    
                enemy.getComponent(monsterController).speed = this.speed
        
                enemy.setPosition(164,randomRange(-160, 180));
     
            }, this.monsterNum, macro.REPEAT_FOREVER, 0);
        }
        
    }
 
    update(deltaTime: number) {
 
    }
}


