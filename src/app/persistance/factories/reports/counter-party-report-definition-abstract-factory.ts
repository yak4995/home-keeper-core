import { ICounterPartyReportDefinition, IEntityCreator, IRepository } from '../../../..';

import { EntityAbstractFactory } from '../../factories/entity-abstract-factory';

export abstract class CounterPartyReportDefinitionAbstractFactory extends EntityAbstractFactory<ICounterPartyReportDefinition> {
  protected constructor(entityCreator: IEntityCreator<ICounterPartyReportDefinition>) {
    super(entityCreator);
  }

  protected static instance: CounterPartyReportDefinitionAbstractFactory = null;

  abstract createEntityRepo(): IRepository<ICounterPartyReportDefinition>;

  public createEntityInstance(fields: Partial<ICounterPartyReportDefinition>): Promise<ICounterPartyReportDefinition> {
    return Promise.resolve(this.entityCreator.getInstance(fields));
  }

  public static setInstance(instance: CounterPartyReportDefinitionAbstractFactory): void {
    this.instance = instance;
  }

  public static getInstance(): CounterPartyReportDefinitionAbstractFactory {
    return this.instance;
  }
}
