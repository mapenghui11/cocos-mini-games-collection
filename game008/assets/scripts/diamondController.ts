import { _decorator, BoxCollider2D, CircleCollider2D, Collider2D, Component, Contact2DType, director, IPhysics2DContact, Node, Prefab } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('createDiamond')
export class createDiamond extends Component {

    diamondNum: number = 0;

    start() {
        let collider = this.node.getComponent(Collider2D);
        collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);

        director.on('diamondUp', ()=> {
            this.node.setPosition(this.node.position.x, this.node.position.y - 3)
        }, this)

        director.on('diamondDown', ()=> {
            this.node.setPosition(this.node.position.x, this.node.position.y + 3)
        }, this)

        director.on('diamondLeft', ()=> {
            this.node.setPosition(this.node.position.x + 3, this.node.position.y)
        }, this)

        director.on('diamondRight', ()=> {
            this.node.setPosition(this.node.position.x - 3, this.node.position.y)
        }, this)

        director.on('diamondRight_Up', ()=> {
            this.node.setPosition(this.node.position.x - 3, this.node.position.y - 3)
        }, this)

        director.on('diamondRight_Down', ()=> {
            this.node.setPosition(this.node.position.x + 3, this.node.position.y + 3)
        }, this)

        director.on('diamondLeft_Up', ()=> {
            this.node.setPosition(this.node.position.x + 3, this.node.position.y - 3)
        }, this)

        director.on('diamondLeft_Down', ()=> {
            this.node.setPosition(this.node.position.x - 3, this.node.position.y + 3)
        }, this)
    }

    onBeginContact(hero_collier: Collider2D, box_collier: Collider2D, contact: IPhysics2DContact | null) {

        if (box_collier.tag === 1) {
            this.scheduleOnce(() => {
                this.node.destroy();
                director.emit('addDiamond')
            }, 0);
        }
    }

    update(deltaTime: number) {
        
    }
}


