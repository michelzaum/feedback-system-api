import { BaseUseCase } from "../../../shared/useCases/BaseUseCase";
import type { IMembershipRepository } from "../repositories/interfaces/IMembershipRepository";
import type { IMember } from "../interfaces/IMember";
import { getProfilePhotoSignedUrl } from "../../profile-photo/services/getProfilePhotoSignedUrl";

export class GetOrganizationMembersUseCase extends BaseUseCase<{ organizationId: string; requesterUserId: string }, IMember[]> {
  constructor(private readonly membershipRepository: IMembershipRepository) {
    super();
  }

  protected async executeInternal({ organizationId }: { organizationId: string; requesterUserId: string }): Promise<IMember[]> {
    const members = await this.membershipRepository.findManyByOrganizationId(organizationId);

    return Promise.all(
      members.map(async ({ fileKey, ...member }) => ({
        ...member,
        profilePhotoUrl: fileKey ? await getProfilePhotoSignedUrl(fileKey) : null,
      })),
    );
  }
}
