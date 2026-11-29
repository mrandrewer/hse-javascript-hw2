import Bow from '../Bow';

describe('Bow', () => {
    test('имеет табличные характеристики', () => {
        const bow = new Bow();

        expect(bow).toMatchObject({
            name: 'Лук',
            attack: 10,
            durability: 200,
            initDurability: 200,
            range: 3,
        });
    });
});
