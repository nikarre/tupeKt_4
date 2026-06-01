import IUnitFactory from "./IUnitFactory";

import PoisonCharacter from "../specialCharacters/poison";

import Warrior from "../baseCharacter/warrior";
import Wizard from "../baseCharacter/wizard";
import Archer from "../baseCharacter/archer";

export default class PoisonFactory implements IUnitFactory {
    warrior(): PoisonCharacter {
        return new PoisonCharacter(new Warrior());
    }

    wizard(): PoisonCharacter {
        return new PoisonCharacter(new Wizard());
    }

    archer(): PoisonCharacter {
        return new PoisonCharacter(new Archer());
    }
}
