import IUnitFactory from "./IUnitFactory";

import FireCharacter from "../specialCharacters/fire";

import Warrior from "../baseCharacter/warrior";
import Wizard from "../baseCharacter/wizard";
import Archer from "../baseCharacter/archer";

export default class FireFactory implements IUnitFactory {
    warrior(): FireCharacter {
        return new FireCharacter(new Warrior());
    }

    wizard(): FireCharacter {
        return new FireCharacter(new Wizard());
    }

    archer(): FireCharacter {
        return new FireCharacter(new Archer());
    }
}
