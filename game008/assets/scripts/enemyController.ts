import { _decorator, Collider2D, Component, Contact2DType, director, IPhysics2DContact, macro, Node, sp, tween, Tween, Vec2, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('enemyController')
export class enemyController extends Component {

    enemyIndex: number = 0;

    enemyHP: number = 100;

    enemyHurtPoint: number = 5;

    moveSpeed: number = 100;

    isEnemyDestroy: boolean = true;

    onLoad() {
        // 获取当前enemy单例的索引
        director.on('enemyIndex', (enemyNumber: number) => {
            this.enemyIndex = enemyNumber;
            director.off('enemyIndex')
        }, this)
    }

    start() {
        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        this.schedule(() => {
            let role = director.getScene().getChildByPath('Canvas/allHero/hero1')
            // let rolePos = role.position

            if (role) {
                let rolePos = role.position
                if (rolePos) {
                    let distance = Vec3.distance(this.node.position, rolePos)

                    let tween = new Tween(this.node);
                    tween.to(distance / this.moveSpeed, { position: rolePos })
                    tween.start();
                }
            }

            // 将数据(tween)附加到节点（Node）对象: 将 tween 对象附加到了节点上，以便在整个脚本中可以访问到它
            // this.node['tween'] = tween;

        }, 0.5, macro.REPEAT_FOREVER, 0)

        // 每隔1秒更新enemy单例的位置, 发送到管理类更新数组中单例的位置
        this.schedule(() => {
            let curPos = this.node.position
            director.emit('updateEnemyPos', this.enemyIndex, curPos)
        }, 0.5, macro.REPEAT_FOREVER, 0)

    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {
        if (box_collier.tag === 2) {
            // console.log('监听到怪物受伤')
            this.enemyHP = this.enemyHP - this.enemyHurtPoint
            if (this.enemyHP <= 0) {
                this.scheduleOnce(() => {
                    this.node.destroy();
                    this.addKillNum()
                }, 0);
            }
            director.emit('deleteEnemyPrefab', this.enemyIndex)
        }
    }

    addKillNum() {
        if (this.isEnemyDestroy) {
            this.isEnemyDestroy = false;
            director.emit('addKillNum')
        }
    }
}


