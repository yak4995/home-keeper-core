import { ICounterParty, IEntityCreator, IRepository } from '../../../..';
import { EntityAbstractFactory } from '../../factories/entity-abstract-factory';

export abstract class CounterPartyAbstractFactory extends EntityAbstractFactory<ICounterParty> {
  protected constructor(entityCreator: IEntityCreator<ICounterParty>) {
    super(entityCreator);
  }

  protected static instance: CounterPartyAbstractFactory = null;

  abstract createEntityRepo(): IRepository<ICounterParty>;

  public static setInstance(instance: CounterPartyAbstractFactory): void {
    this.instance = instance;
  }

  public static getInstance(): CounterPartyAbstractFactory {
    return this.instance;
  }
}
