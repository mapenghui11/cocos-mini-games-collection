import { _decorator, BatchedSkinningModelComponent, color, Component, director, find, instantiate, Label, macro, Node, Prefab, Vec3 } from 'cc';
import { enemyController } from './enemyController';
const { ccclass, property } = _decorator;

@ccclass('enemyManager')
export class enemyManager extends Component {

    isRevive: boolean = true;

    enemyNumber: number = 0;

    // enemyHurtPoint: number = 5;

    @property(Node)
    role: Node = null;

    @property(Prefab)
    enemyPrefab: Prefab = null;

    // 存放所有预制体节点的数组
    allEnemyNodes = {}

    // 开始射击的最大距离
    isMinDistance: number = 300

    // 距离玩家最近的enemy的索引
    targetEnemyIndex: number = 0;

    start() {

        director.on('revive', () => {
            // console.log('fffffffffffff')
            this.isRevive = false
        })

        director.on('revive_move', ()=>{
            this.isRevive = true
        })

        this.schedule(() => {

            if (this.isRevive) {
                let randomX = this.getRandom(-1000, 1000)
                let randomY = this.getRandom(-2000, 2000)

                let enemy = instantiate(this.enemyPrefab);

                enemy.setParent(find('Canvas'));
                enemy.setPosition(randomX, randomY);
                enemy.setSiblingIndex(4);

                this.enemyNumber++
                director.emit('enemyIndex', this.enemyNumber)
            }

        }, 0.5, macro.REPEAT_FOREVER, 0)

        // 更新updateEnemyPos敌人的位置
        director.on('updateEnemyPos', (targetIndex: number, targetPos: Vec3) => {
            // console.log('監聽到enemy位置更新')
            this.allEnemyNodes[targetIndex.toString()] = targetPos;
            let keys: string[] = Object.keys(this.allEnemyNodes);

            if (keys && this.role) {
                let rolePos = this.role.position
                if (rolePos) {
                    for (let i of keys) {
                        this.targetEnemyIndex = parseInt(i)
                        let enemyPos: Vec3 = this.allEnemyNodes[i.toString()];
                        let distance = Vec3.distance(enemyPos, rolePos)
                        if (distance < this.isMinDistance) {
                            this.isMinDistance = distance;
                            this.targetEnemyIndex = parseInt(i)
                        }
                    }
                    if (this.isMinDistance < 1000) {
                        director.emit('targetEnemyIndex', this.targetEnemyIndex, this.allEnemyNodes)
                    }
                }
            }
        }, this);

        director.on('deleteEnemyPrefab', (enemyIndex: number) => {
            delete this.allEnemyNodes[enemyIndex.toString()]
        }, this)
    }

    // 计算两个数范围之间的随机数
    getRandom(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}
