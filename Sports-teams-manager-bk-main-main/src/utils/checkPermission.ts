import { UnauthorizedException } from '@nestjs/common';

export const checkRequesterBelongsToBranches = (
  branchId: string,
  user: any,
) => {
  if (!user.branchesIds.includes(branchId)) {
    throw new UnauthorizedException('you are not allowed to do this action');
  }
};

export const checkRequesterBelongsToCustomer = (
  customerId: string,
  requester: any,
  userId?: string,
) => {
  if (requester.customerId !== customerId) {
    throw new UnauthorizedException('you are not allowed to do this action');
  }
  if (userId && requester.id !== userId) {
    throw new UnauthorizedException('you are not allowed to do this action');
  }
};
