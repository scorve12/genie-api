import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { BeansService } from './beans.service';
import { PrismaService } from '../database/prisma.service';

describe('BeansService', () => {
  let service: BeansService;
  let prisma: PrismaService;

  const mockPrismaService = {
    coffee: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BeansService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<BeansService>(BeansService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of beans', async () => {
      const mockBeans = [
        {
          id: 1,
          name: 'Test Bean',
          origin: 'Test Origin',
          roastLevel: 'Medium',
          flavor: JSON.stringify(['test']),
          description: 'Test Description',
          price: 10.99,
          image: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      mockPrismaService.coffee.findMany.mockResolvedValue(mockBeans);

      const result = await service.findAll();
      expect(result).toHaveLength(1);
      expect(result[0].flavor).toEqual(['test']);
    });
  });

  describe('findOne', () => {
    it('should return a bean by id', async () => {
      const mockBean = {
        id: 1,
        name: 'Test Bean',
        origin: 'Test Origin',
        roastLevel: 'Medium',
        flavor: JSON.stringify(['test']),
        description: 'Test Description',
        price: 10.99,
        image: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrismaService.coffee.findUnique.mockResolvedValue(mockBean);

      const result = await service.findOne(1);
      expect(result.id).toBe(1);
      expect(result.flavor).toEqual(['test']);
    });

    it('should throw NotFoundException when bean not found', async () => {
      mockPrismaService.coffee.findUnique.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });
});
