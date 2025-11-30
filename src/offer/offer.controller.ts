
import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus, UseGuards } from '@nestjs/common';
import { OfferService } from './offer.service';
import { CreateOfferDto } from './dto/create-offer.dto';
import { UpdateOfferDto } from './dto/update-offer.dto';
import { response } from 'express';
import { AccessTokenGuard } from 'src/common/guards/AccessTokenGuard.guard';

@Controller('offer')
export class OfferController {
  constructor(private readonly offerService: OfferService) {}
 // @UseGuards(AccessTokenGuard)  to protect the router
  @Post()
  async create(@Res() response,@Body() createOffer: CreateOfferDto) {
    try {
      const newOffer=await this.offerService.createOffer(createOffer)
      return response.status(HttpStatus.CREATED).json({
        message:'offre created with success',newOffer})
      }
       catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json(
        {
          message:'failed to create offer'+error
          }
      )
      
    }
  }

  @Get()
  async findAll(@Res() response) {
    try{
      const allOffer=await this.offerService.findAllOffer()
      return response.status(HttpStatus.ACCEPTED).json({message:'all offers are showing',allOffer})
    }
    catch(error)
    {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'failed to get all offer'+error})
    }
  }

  @Get(':id')
  async findOne(@Res() response,@Param('id') id: string) {
    try {
      const offer=await this.offerService.findOneByIdOffer(id)
      return response.status(HttpStatus.ACCEPTED).json({message:'this is the offer',offer})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'failed to get the offer'+error})
    }
  }

  @Patch(':id')
  async updateOffer(@Res() response,@Param('id') id: string, @Body() updateOfferDto: UpdateOfferDto) {
    try {
      const offer=await this.offerService.updateOffer(id,updateOfferDto)
      return response.status(HttpStatus.ACCEPTED).json({message:'offer is updated',offer})
      
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'failed to update the offer'+error})
      
    }
  }

  @Delete(':id')
  async removeOffer(@Res() response ,@Param('id') id: string) {
    try {
      const offer=await this.offerService.removeOffer(id)
      return response.status(HttpStatus.ACCEPTED).json({message:'moffer is deleted',offer})
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json('offer not removed'+error)
    }
  }
  @Get('/by_recruter/:id')
  async getOfferByRecruterId(@Res() response,@Param('id') id: string) {
    try {
      const recruter=await this.offerService.getOfferByRecruterId(id)
      return response.status(HttpStatus.ACCEPTED).json(recruter)
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({message:'error'+error})
    }
}
}