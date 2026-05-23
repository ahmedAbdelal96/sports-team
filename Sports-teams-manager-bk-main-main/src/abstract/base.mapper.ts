export interface BaseMapper<DBType, DomainType> {
  toDomain(prismaEntity: DBType): Promise<DomainType>;
  toPrisma(domainEntity: DomainType): Promise<DBType>;
}
